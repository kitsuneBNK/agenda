# Arquitetura segura recomendada

Este projeto ainda e um prototipo local. Ele ajuda a visualizar telas, fluxos e regras, mas nao deve guardar dados reais de pessoas enquanto estiver usando apenas HTML, CSS, JavaScript e `localStorage`.

## Por que o prototipo atual nao e seguro para producao

No navegador, qualquer pessoa com acesso ao computador pode abrir as ferramentas de desenvolvedor e ler ou alterar os dados salvos no `localStorage`. Tambem e possivel ver o codigo JavaScript completo, porque todo front-end precisa ser enviado para o navegador para funcionar.

Por isso, regras importantes nao devem depender apenas do front-end:

- login e senha;
- permissao de administrador, coordenador ou visualizador;
- dados de apoiadores, liderancas e membros;
- confirmacoes de WhatsApp;
- exportacao de dados;
- validacao contra cadastros falsos.

## Modelo seguro para a proxima etapa

Use uma arquitetura em camadas:

1. Front-end
   - Mostra as telas.
   - Envia pedidos para a API.
   - Nunca guarda senha, token permanente ou regra sensivel.
   - Nao decide sozinho quais dados o usuario pode acessar.

2. API/back-end
   - Confere login.
   - Valida permissao em toda requisicao.
   - Decide quais registros o usuario pode ver ou editar.
   - Gera codigos de confirmacao com validade curta.
   - Registra auditoria de acoes importantes.

3. Banco de dados
   - Guarda dados reais.
   - Usa relacoes entre usuarios, coordenadores, regioes, apoiadores e membros.
   - Aplica filtros por perfil quando possivel.
   - Mantem backups controlados.

4. Servicos externos
   - WhatsApp/API de mensagens.
   - Envio de notificacoes.
   - Nunca expor chaves de API no front-end.

## Regras de acesso

Administrador:
- pode ver todos os dados;
- pode criar usuarios;
- pode exportar tabelas;
- pode gerenciar eventos e automacoes.

Coordenador:
- ve somente regioes vinculadas a ele;
- ve somente apoiadores vinculados a ele;
- pode cadastrar novos apoiadores dentro do proprio escopo;
- pode criar eventos vinculados aos proprios apoiadores;
- pode liberar ou bloquear se um apoiador pode gerenciar eventos vinculados a ele;
- pode liberar a edicao de um evento especifico para o apoiador vinculado ao evento;
- ve somente populacao vinculada aos proprios apoiadores;
- nao ve apoiadores de outros coordenadores;
- nao edita eventos globais;
- nao exporta dados de outras regioes.

Perfil proprio:
- todo cadastro pode ter um login;
- edita somente os proprios dados;
- nao ve tabelas gerais;
- nao acessa apoiadores, eventos, coordenadores ou usuarios;
- serve para a pessoa corrigir telefone, e-mail, regiao de voto e dados basicos.
- para trocar senha, deve informar a senha atual e repetir a nova senha duas vezes.
- apoiador so gerencia eventos quando o coordenador liberar essa permissao no cadastro dele.
- mesmo sem permissao geral, o apoiador pode editar um evento especifico quando o coordenador liberar esse evento.
- populacao pode corrigir regiao onde mora, regiao onde vota e apoiador vinculado ao proprio cadastro.
- apoiador pode ver uma aba propria com eventos vinculados e estatisticas da populacao ligada ao convite dele.

Logins de teste do prototipo:
- apoiador: `teste.apoiador@local.com` / `123456`;
- populacao: `teste.populacao@local.com` / `123456`.

## Relacao entre apoiador e populacao

A populacao deve ser uma tabela separada dos apoiadores. Cada pessoa da populacao precisa ter um `apoiadorId`, que indica quem fez a indicacao ou quem tem influencia sobre aquele contato.

Tambem e importante separar `regiaoId` e `regiaoVotoId`:

- `regiaoId`: onde a pessoa mora, atua ou foi cadastrada pelo apoiador.
- `regiaoVotoId`: onde a pessoa vota.

Essa separacao e necessaria porque uma pessoa pode morar em uma regiao administrativa e votar em outra. Para analise eleitoral, a regiao de voto pode ser mais importante que a regiao de moradia.

O campo de eleitores cadastrados da regiao deve ser calculado automaticamente pela quantidade de pessoas cadastradas com `regiaoVotoId` naquela regiao. Esse total pode somar apoiadores e populacao validada/cadastrada, dependendo da regra operacional definida.

Modelo simples:

- `usuarios`: controla login e permissao.
- `coordenadores`: representa quem gerencia regioes e apoiadores.
- `regioes`: representa a area de atuacao.
- `apoiadores`: pessoas que ajudam na mobilizacao.
- `populacao`: pessoas indicadas por apoiadores.
- `confirmacoes_whatsapp`: registros temporarios usados apenas para confirmar que a pessoa tem acesso ao telefone informado.

Essa separacao evita misturar quem trabalha na mobilizacao com quem foi apenas indicado pela mobilizacao.

Cada apoiador ou pessoa da populacao pode ter um registro correspondente em `usuarios`. Esse usuario deve guardar apenas o vinculo, como `personId` ou `memberId`, e receber permissao de perfil proprio. A API deve validar esse vinculo antes de permitir qualquer edicao.

## QR Code estatico por perfil

Cada perfil pode ter um codigo estatico vinculado ao usuario. Esse codigo pode ser exibido como QR Code para:

- marcar presenca em eventos;
- liberar entrada em eventos;
- confirmar que aquele perfil existe no sistema.

No prototipo, o QR Code e uma representacao visual gerada no front-end. Em producao, o codigo deve ser validado no back-end antes de liberar entrada. O ideal e registrar no banco:

- `profileCode`: codigo publico do perfil;
- `eventoId`: evento onde foi usado;
- `checkedAt`: data e hora da leitura;
- `status`: presente, liberado, recusado ou duplicado;
- `operadorId`: usuario que fez a leitura.

Mesmo com QR estatico, o sistema deve impedir presenca duplicada no mesmo evento e registrar auditoria da leitura.

Na interface, os QR Codes devem ficar fora da tela de edicao do perfil, acessiveis pela barra lateral. O QR Code de presenca e o QR Code de convite tambem devem ficar em telas separadas, para a pessoa mostrar somente o codigo necessario no momento.

## QR Code de convite e cadastro

Coordenadores e apoiadores podem ter um QR Code de convite. Quando uma pessoa se cadastra por esse QR, o sistema ja sabe quem convidou. Eventos tambem podem ter QR Code proprio, permitindo contar quantos cadastros nasceram naquele evento.

Fluxo recomendado:

1. Coordenador, apoiador ou evento gera/exibe um QR Code de convite.
2. Pessoa escaneia o QR e abre o cadastro.
3. Sistema preenche automaticamente `convidadoPor`, `apoiadorId`, `coordenadorId` ou `eventoOrigemId`, conforme o QR usado.
4. Pessoa informa telefone.
5. Back-end verifica se o telefone ja existe em qualquer usuario.
6. Back-end envia um codigo de confirmacao pelo WhatsApp para aquele telefone.
7. Cadastro so e confirmado se o codigo digitado for valido para aquele telefone.

Regra importante: telefone deve ser unico no sistema. Nao deve existir dois usuarios, apoiadores ou pessoas da populacao com o mesmo numero.

## Protecao contra vazamento de informacao

Medidas recomendadas:

- usar HTTPS;
- salvar senha apenas com hash forte no servidor, como Argon2 ou bcrypt;
- usar cookies `HttpOnly`, `Secure` e `SameSite`;
- expirar sessao por tempo de inatividade;
- aplicar controle de permissao no back-end;
- registrar logs de acesso, edicao, exportacao e exclusao;
- bloquear muitas tentativas de login;
- limitar exportacoes;
- mascarar telefone e e-mail quando o usuario nao tiver permissao total;
- separar ambiente de teste e producao;
- nunca colocar chaves de API dentro do JavaScript publico.

## Protecao contra copia de codigo

Nao existe forma perfeita de impedir copia de codigo front-end, porque o navegador precisa baixar HTML, CSS e JavaScript. A protecao real vem de nao colocar segredos e regras criticas no front-end.

Boas praticas:

- manter regras sensiveis no servidor;
- nao publicar chaves, senhas ou tokens;
- minificar o front-end em producao;
- versionar o codigo em repositorio privado;
- controlar quem tem acesso ao repositorio;
- usar licenca e termos de uso;
- auditar acessos ao painel administrativo.

## Fluxo seguro de QR Code com confirmacao por WhatsApp

No prototipo, a confirmacao usa o codigo `123456` apenas como representacao visual. Em producao, o fluxo seguro seria:

1. Coordenador, apoiador ou evento exibe um QR Code de convite.
2. Pessoa escaneia o QR Code e abre o cadastro.
3. Back-end identifica a origem do convite, como apoiador, coordenador ou evento.
4. Pessoa informa telefone e dados basicos.
5. Back-end verifica se o telefone ja existe em qualquer usuario.
6. Back-end envia um codigo de confirmacao pelo WhatsApp.
7. Pessoa informa o codigo recebido.
8. Back-end valida o codigo, confirma o telefone e cria o cadastro com auditoria.
9. Cadastro pode entrar como validado, pendente ou suspeito conforme as regras de risco.

O codigo enviado pelo WhatsApp nao deve funcionar como convite. Ele serve apenas para confirmar que a pessoa controla aquele numero. A origem do convite vem do QR Code, e a seguranca contra duplicidade vem da regra de telefone unico.

## Recuperacao de conta

A recuperacao de conta tambem deve ser feita fora do painel logado. O fluxo seguro recomendado e:

1. Pessoa informa e-mail ou telefone cadastrado.
2. Back-end procura a conta sem revelar dados sensiveis na resposta.
3. Pessoa solicita o envio do codigo.
4. Back-end envia um codigo de confirmacao pelo WhatsApp cadastrado.
5. Pessoa informa o codigo recebido.
6. Sistema exige nova senha e repeticao da nova senha.
7. Back-end troca a senha, encerra sessoes antigas e registra auditoria.

No prototipo, a tela usa o codigo `123456` apenas para representar o codigo recebido no WhatsApp.

## Explicacao simples da logica

O front-end deve ser tratado como a vitrine do sistema. Ele mostra botoes, tabelas e formularios. O back-end deve ser tratado como a porta com fechadura: ele confere quem e o usuario, quais dados ele pode acessar e se uma acao e permitida. O banco guarda as informacoes reais. Assim, mesmo que alguem copie o JavaScript ou tente alterar a tela pelo navegador, nao consegue acessar dados que o servidor nao autorizou.
