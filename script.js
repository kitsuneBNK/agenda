const KEY='crm-politico-brasilia-permissoes-v2';
// Required Notice: Copyright (c) 2026 Caio Victor Rodrigues dos Santos. Uso nao comercial. Veja LICENCA.md e NOTICE.md.
const APP_AUTHOR='Caio Victor Rodrigues dos Santos';
const APP_LICENSE='Uso nao comercial';
const APP_SIGNATURE='CVRS-AGENDA-LOCAL-2026-NAO-COMERCIAL';
const KONAMI_URL='https://www.youtube.com/watch?v=Co49RdchlRk';
const DB_NAME='crm-brasilia-admin-local';
const DB_VERSION=1;
const DB_STORE='estado';
const DB_RECORD_ID='crm-admin-local';
const SERVER_DB_URL='api/db';
const LOCAL_ADMIN_ID='u1';
const ADMIN_SCREENS=['dashboard','regions','people','events','automations','data'];
const ADMIN_PERMISSIONS=['viewDashboard','manageRegions','managePeople','manageEvents','manageAutomations','manageLocalData','exportData'];
const seed={
  appAuthor:APP_AUTHOR,appLicense:APP_LICENSE,appSignature:APP_SIGNATURE,
  currentUserId:LOCAL_ADMIN_ID,screen:'dashboard',selectedRegionId:'reg1',detailType:'',detailId:'',detailFrom:'people',
  users:[
    {id:'u1',nome:'Administrador Local',email:'adm@local.com',role:'adm',ativo:true,permissions:[...ADMIN_PERMISSIONS]}
  ],
  regions:[
    {id:'reg1',nome:'Plano Piloto',populacao:220393,eleitores:175000,meta:18000,coordenadorIds:['c1'],obs:'Área central com quadras, setores e grande circulação diária.'},
    {id:'reg2',nome:'Ceilândia',populacao:350000,eleitores:260000,meta:32000,coordenadorIds:['c2'],obs:'Região estratégica com forte presença comunitária.'},
    {id:'reg3',nome:'Taguatinga',populacao:220000,eleitores:170000,meta:21000,coordenadorIds:[],obs:'Região com comércio intenso e pontos de mobilização.'}
  ],
  coordinators:[
    {id:'c1',nome:'Ana Coordenadora',telefone:'(61) 99999-1000',email:'ana@email.com',funcao:'coordenador_regional',regiaoId:'reg1',ativo:true,descricao:'Responsável por articular lideranças e acompanhar demandas do Plano Piloto.'},
    {id:'c2',nome:'Bruno Mobilizador',telefone:'(61) 99999-2000',email:'bruno@email.com',funcao:'coordenador_regional',regiaoId:'reg2',ativo:true,descricao:'Apoia mobilização territorial e organização de agendas comunitárias.'}
  ],
  people:[
    {id:'p1',nome:'João Apoiador',telefone:'(61) 98888-1111',email:'joao@email.com',regiaoId:'reg1',regiaoVotoId:'reg1',coordenadorId:'c1',grupo:'Juventude',funcao:'voluntario',interesse:'alto',aceitaWhatsApp:true,contatoStatus:'ativo',ultimoContato:'2026-05-10',proximoContato:'2026-05-20',tentativasSemResposta:0,motivoContato:'Contato com boa resposta.',historicoContato:[],descricao:'Apoiador cadastrado com boa resposta nos últimos contatos.'},
    {id:'p2',nome:'Maria Comunitária',telefone:'(61) 98888-2222',email:'maria@email.com',regiaoId:'reg2',regiaoVotoId:'reg2',coordenadorId:'c2',grupo:'Comunitário',funcao:'lideranca',interesse:'alto',aceitaWhatsApp:true,contatoStatus:'ativo',ultimoContato:'2026-05-12',proximoContato:'2026-05-18',tentativasSemResposta:0,motivoContato:'Liderança ativa na região.',historicoContato:[],descricao:'Liderança local com atuação comunitária relevante na região.'},
    {id:'p3',nome:'Pedro Comércio',telefone:'(61) 98888-3333',email:'pedro@email.com',regiaoId:'reg3',regiaoVotoId:'reg1',grupo:'Comércio',funcao:'apoiador',interesse:'medio',aceitaWhatsApp:false,contatoStatus:'em_observacao',ultimoContato:'',proximoContato:'',tentativasSemResposta:1,motivoContato:'Aguardando confirmação de interesse.',historicoContato:[],descricao:'Contato em observação; verificar interesse antes de novas abordagens.'},
    {id:'p-test-apoiador',nome:'Teste Apoiador',telefone:'(61) 98888-4444',email:'teste.apoiador@local.com',regiaoId:'reg1',regiaoVotoId:'reg2',coordenadorId:'c1',grupo:'Teste',funcao:'apoiador',interesse:'medio',aceitaWhatsApp:true,podeGerenciarEventos:true,contatoStatus:'ativo',ultimoContato:'',proximoContato:'',tentativasSemResposta:0,motivoContato:'Cadastro manual de teste.',historicoContato:[],descricao:'Cadastro manual criado para validar a agenda local.'}
  ],
  events:[
    {id:'e1',titulo:'Reunião de Lideranças',data:'2026-06-05T19:00',local:'Auditório comunitário',regiaoId:'reg1',grupoAlvo:'Todos',funcaoAlvo:'lideranca',dias:3,msg:'Olá! Lembrete da reunião de lideranças.',status:'programado',dataOriginal:'',motivoStatus:'',atualizadoEm:'',historicoStatus:[],attendance:[]}
  ],
  automations:[
    {id:'a1',eventoId:'e1',regiaoId:'reg1',grupoAlvo:'Todos',funcaoAlvo:'lideranca',dias:3,ativo:true,previa:'0 destinatário(s) estimados.'}
  ],
  populationMembers:[
    {id:'m1',apoiadorId:'p1',nome:'Carlos Silva',telefone:'(61) 97777-1000',regiaoId:'reg1',regiaoVotoId:'reg1',origem:'manual',validacao:'validado',risco:0,motivo:'Cadastro manual conferido pelo administrador.',whatsappConfirmado:false,criadoEm:'2026-05-12'},
    {id:'m2',apoiadorId:'p2',nome:'Fernanda Costa',telefone:'(61) 97777-2000',regiaoId:'reg2',regiaoVotoId:'reg3',origem:'manual',validacao:'pendente',risco:1,motivo:'Aguardando conferência manual.',whatsappConfirmado:false,criadoEm:'2026-05-13'},
    {id:'m-test-populacao',apoiadorId:'p-test-apoiador',nome:'Teste População',telefone:'(61) 97777-3000',email:'teste.populacao@local.com',regiaoId:'reg1',regiaoVotoId:'reg3',origem:'manual',validacao:'validado',risco:0,motivo:'Cadastro manual de teste.',whatsappConfirmado:false,criadoEm:'2026-05-15'}
  ]
};
let db=structuredClone(seed);
let localDbReady=false;
let localDbMessage='Carregando agenda local...';
let localDbDriver='loading';
bootLocalDatabase();
let personTab='people';
let personFilters={q:'',regiaoId:'',coordenadorId:'',status:'',tipo:''};
let sidebarOpen=window.matchMedia('(min-width: 900px)').matches;

function normalizeData(raw){
  try{
    let d={...structuredClone(seed),...(raw||{})};

    // Backups antigos podem trazer contas antigas. No modo local atual,
    // tudo e reduzido para uma unica conta tecnica de administrador.
    let savedUsers=Array.isArray(raw?.users)?raw.users:[];
    let adminRecord=savedUsers.find(u=>u.id===LOCAL_ADMIN_ID)||savedUsers.find(u=>u.role==='adm')||seed.users[0];
    d.users=[{
      id:LOCAL_ADMIN_ID,
      nome:adminRecord.nome||'Administrador Local',
      email:adminRecord.email||'adm@local.com',
      role:'adm',
      ativo:true,
      permissions:[...ADMIN_PERMISSIONS]
    }];
    delete d.selectedUserId;
    if(d.screen==='users')d.screen='data';

    d.regions=Array.isArray(d.regions)?d.regions.map(r=>({...r,coordenadorIds:Array.isArray(r.coordenadorIds)?r.coordenadorIds:(r.coordenadorId?[r.coordenadorId]:[])})):[];
    d.coordinators=Array.isArray(d.coordinators)?d.coordinators.map(c=>({...c,descricao:c.descricao||''})):[];
    d.people=Array.isArray(d.people)?d.people:[];
    d.populationMembers=Array.isArray(d.populationMembers)?d.populationMembers:[];
    seed.people.filter(p=>p.id.startsWith('p-test-')).forEach(p=>{if(!d.people?.some(x=>x.id===p.id))d.people.push(structuredClone(p))});
    seed.populationMembers.filter(m=>m.id.startsWith('m-test-')).forEach(m=>{if(!d.populationMembers?.some(x=>x.id===m.id))d.populationMembers.push(structuredClone(m))});
    d.people=(d.people||[]).map(p=>({
      ...p,
      contatoStatus:p.contatoStatus||'ativo',
      ultimoContato:p.ultimoContato||'',
      proximoContato:p.proximoContato||'',
      regiaoVotoId:p.regiaoVotoId||p.regiaoId||'',
      coordenadorId:p.coordenadorId||'',
      podeGerenciarEventos:p.podeGerenciarEventos===true,
      tentativasSemResposta:Number(p.tentativasSemResposta||0),
      motivoContato:p.motivoContato||'',
      descricao:p.descricao||'',
      historicoContato:Array.isArray(p.historicoContato)?p.historicoContato:[]
    }));
    d.events=(d.events||[]).map(e=>{
      let {eventCode,...eventData}=e;
      return {
        ...eventData,
        status:e.status||'programado',
        dataOriginal:e.dataOriginal||'',
        motivoStatus:e.motivoStatus||'',
        atualizadoEm:e.atualizadoEm||'',
        historicoStatus:Array.isArray(e.historicoStatus)?e.historicoStatus:[],
        attendance:Array.isArray(e.attendance)?e.attendance:[],
        apoiadorPodeEditar:e.apoiadorPodeEditar===true
      };
    });
    d.automations=(d.automations||[]).map(a=>({...a,ativo:a.ativo!==false,previa:a.previa||''}));
    d.populationMembers=(d.populationMembers||[]).map(m=>{
      let {inviteCode,...memberData}=m;
      return {
        ...memberData,
        email:m.email||'',
        origem:m.origem||'manual',
        regiaoVotoId:m.regiaoVotoId||m.regiaoId||'',
        validacao:m.validacao||'pendente',
        risco:Number(m.risco||0),
        motivo:m.motivo||'',
        eventoOrigemId:m.eventoOrigemId||'',
        convidadoPor:m.convidadoPor||'',
        whatsappConfirmado:m.whatsappConfirmado===true,
        criadoEm:m.criadoEm||todayISO()
      };
    });
    return d;
  }catch(e){return structuredClone(seed)}
}
function openLocalDatabase(){
  return new Promise((resolve,reject)=>{
    let request=indexedDB.open(DB_NAME,DB_VERSION);
    request.onupgradeneeded=()=>{
      let database=request.result;
      if(!database.objectStoreNames.contains(DB_STORE))database.createObjectStore(DB_STORE,{keyPath:'id'});
    };
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
function localDbRequest(mode,handler){
  return openLocalDatabase().then(database=>new Promise((resolve,reject)=>{
    let tx=database.transaction(DB_STORE,mode);
    let store=tx.objectStore(DB_STORE);
    let request=handler(store);
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
    tx.oncomplete=()=>database.close();
    tx.onerror=()=>{database.close();reject(tx.error)};
  }));
}
function readLocalData(){
  return localDbRequest('readonly',store=>store.get(DB_RECORD_ID)).then(record=>record?.data||null);
}
function writeLocalData(data){
  return localDbRequest('readwrite',store=>store.put({id:DB_RECORD_ID,data:structuredClone(data),updatedAt:new Date().toISOString()}));
}
function deleteLocalData(){
  return localDbRequest('readwrite',store=>store.delete(DB_RECORD_ID));
}
function withTimeout(promise,ms,message='Tempo esgotado'){
  return Promise.race([
    promise,
    new Promise((_,reject)=>setTimeout(()=>reject(new Error(message)),ms))
  ]);
}
function readServerData(){
  return fetch(SERVER_DB_URL,{cache:'no-store'}).then(response=>{
    if(!response.ok)throw new Error('Servidor local sem banco.');
    return response.text();
  }).then(text=>text.trim()?JSON.parse(text):{});
}
function writeServerData(data){
  return fetch(SERVER_DB_URL,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(data)
  }).then(response=>{
    if(!response.ok)throw new Error('Falha ao gravar banco local.');
    return response.json().catch(()=>({ok:true}));
  });
}
function readLegacyStorage(){
  try{
    let saved=localStorage.getItem(KEY);
    return saved?JSON.parse(saved):null;
  }catch(e){return null}
}
async function bootLocalDatabase(){
  renderLoading();
  if(location.protocol==='file:'){
    localDbMessage='Use o atalho abrir-app-local.bat para iniciar a agenda local.';
    renderLoading();
    return;
  }
  try{
    let stored=await withTimeout(readServerData(),1800,'Servidor local indisponível');
    db=normalizeData(Object.keys(stored||{}).length?stored:seed);
    localDbReady=true;
    localDbDriver='server';
    localDbMessage='Pronto para cadastrar e consultar';
    prepareLocalAdminStore();
    render();
    return;
  }catch(e){}
  try{
    let stored=await withTimeout(readLocalData(),2500,'IndexedDB demorou para responder');
    let legacy=!stored?readLegacyStorage():null;
    db=normalizeData(stored||legacy||seed);
    localDbReady=true;
    localDbDriver='indexeddb';
    localDbMessage='Pronto no navegador';
    prepareLocalAdminStore();
    if(legacy&&!stored)try{localStorage.removeItem(KEY)}catch(e){}
    render();
  }catch(e){
    db=normalizeData(readLegacyStorage()||seed);
    localDbReady=true;
    localDbDriver='legacy';
    localDbMessage='Pronto em modo navegador';
    prepareLocalAdminStore();
    render();
    toast('Banco local em modo emergencial.');
  }
}
function save(){
  if(!localDbReady)return Promise.resolve();
  if(localDbDriver==='server'){
    return writeServerData(db).then(()=>{localDbMessage='Alterações salvas'}).catch(()=>{localDbMessage='Não foi possível salvar.'});
  }
  if(localDbDriver==='indexeddb'){
    return writeLocalData(db).then(()=>{localDbMessage='Alterações salvas'}).catch(()=>{localDbMessage='Não foi possível salvar.'});
  }
  try{
    localStorage.setItem(KEY,JSON.stringify(db));
    localDbMessage='Alterações salvas no navegador';
  }catch(e){
    localDbMessage='Erro ao salvar dados locais.';
  }
  return Promise.resolve();
}
function prepareLocalAdminStore(persist=true){
  // Mantem o prototipo sempre em modo administrador local, sem tela de autenticacao.
  db.appAuthor=APP_AUTHOR;
  db.appLicense=APP_LICENSE;
  db.appSignature=APP_SIGNATURE;
  db.users=Array.isArray(db.users)?db.users:[];
  let admin=db.users.find(u=>u.id===LOCAL_ADMIN_ID)||db.users.find(u=>u.role==='adm')||seed.users[0];
  db.users=[{
    id:LOCAL_ADMIN_ID,
    nome:admin.nome||'Administrador Local',
    email:admin.email||'adm@local.com',
    role:'adm',
    ativo:true,
    permissions:[...ADMIN_PERMISSIONS]
  }];
  db.currentUserId=LOCAL_ADMIN_ID;
  delete db.selectedUserId;
  if(db.screen==='users')db.screen='data';
  if(!(ADMIN_SCREENS.includes(db.screen)||db.screen==='details'))db.screen='dashboard';
  db.events.forEach(e=>{e.attendance=Array.isArray(e.attendance)?e.attendance:[]});
  if(persist)save();
}
function id(p){return p+'-'+Date.now()+'-'+Math.random().toString(16).slice(2)}
function user(){return db.users.find(u=>u.id===db.currentUserId)||null}
function has(k){return ADMIN_PERMISSIONS.includes(k)}
function isAdmin(){return true}
function regionCoordinatorIds(region){return Array.isArray(region?.coordenadorIds)?region.coordenadorIds:(region?.coordenadorId?[region.coordenadorId]:[])}
function scopedPeople(){return db.people}
function scopedPopulationMembers(){
  let allowedSupporters=new Set(scopedPeople().map(p=>p.id));
  return (db.populationMembers||[]).filter(m=>allowedSupporters.has(m.apoiadorId));
}
function registeredVoters(regionId,peopleList=scopedPeople(),memberList=scopedPopulationMembers()){
  let people=peopleList.filter(p=>p.regiaoVotoId===regionId).length;
  let members=memberList.filter(m=>m.regiaoVotoId===regionId).length;
  return people+members;
}
function scopedRegions(){return db.regions}
function canManageCoordinators(){return has('managePeople')}
function canAccessEvents(){return has('manageEvents')}
function canCreateEvent(){return has('manageEvents')}
function scopedEvents(){return db.events}
function canManageEvent(e){return !!e&&has('manageEvents')}
function eventSupporterSelect(name,sel=''){
  return `<select name="${name}"><option value="">Evento geral sem apoiador</option>${db.people.map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(p.nome)} - ${esc(rname(p.regiaoId))}</option>`).join('')}</select>`;
}
function esc(v){return String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#039;")}
function n(v){return Number(v||0).toLocaleString('pt-BR')}
function toast(t){let el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(window.tt);window.tt=setTimeout(()=>el.classList.remove('show'),2400)}
function rname(id){return db.regions.find(r=>r.id===id)?.nome||'Sem região'}
function cname(id){return id?(db.coordinators.find(c=>c.id===id)?.nome||'Coordenador não encontrado'):'Sem coordenador definido'}
function regionCoordinatorNames(region){let names=regionCoordinatorIds(region).map(id=>cname(id));return names.length?names.join(', '):'Sem coordenador definido'}
function visibleRegionCoordinatorNames(region){return regionCoordinatorNames(region)}
function fdate(v){
  if(!v)return'Sem data';
  let text=String(v);
  if(/^\d{4}-\d{2}-\d{2}$/.test(text)){
    let [year,month,day]=text.split('-').map(Number);
    return new Date(year,month-1,day).toLocaleDateString('pt-BR');
  }
  let d=new Date(text);
  return isNaN(d)?text:d.toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
}
function todayISO(){return new Date().toISOString().slice(0,10)}
function norm(v){return String(v||'').trim().toLowerCase()}
function phoneExists(phone,currentType='',currentId=''){
  let normalized=normalizePhone(phone);
  if(!normalized)return false;
  let inPeople=db.people.some(p=>!(currentType==='person'&&p.id===currentId)&&normalizePhone(p.telefone)===normalized);
  let inMembers=(db.populationMembers||[]).some(m=>!(currentType==='member'&&m.id===currentId)&&normalizePhone(m.telefone)===normalized);
  let inCoords=db.coordinators.some(c=>!(currentType==='coordinator'&&c.id===currentId)&&normalizePhone(c.telefone)===normalized);
  return inPeople||inMembers||inCoords;
}

function safeText(v){return esc(v||'')}
function canEditPeople(){return has('managePeople')}
function descCell(entity,id,value){
  return `<div class="descRead">${safeText(value||'Sem descrição cadastrada.')}</div>`;
}
function openModal(title,body){
  document.getElementById('modalRoot').innerHTML=`<div class="modalOverlay" onclick="if(event.target===this)closeModal()"><section class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modalHeader"><h2>${esc(title)}</h2><button class="iconBtn" type="button" onclick="closeModal()" aria-label="Fechar">×</button></div><div class="modalBody">${body}</div></section></div>`;
}
function closeModal(){document.getElementById('modalRoot').innerHTML=''}
function saveDescription(entity,itemId,value){
  if(!canEditPeople()) return toast('Sem permissão para editar descrições.');
  let list=entity==='coordinator'?db.coordinators:db.people;
  let item=list.find(x=>x.id===itemId);
  if(!item) return;
  item.descricao=value.trim();
  item.atualizadoEm=new Date().toISOString();
  save();
  toast('Descrição salva.');
}
function isLeadershipPerson(p){
  let f=norm(p.funcao), g=norm(p.grupo);
  return f.includes('lider') || g.includes('lider');
}
function exportRegionTable(type){
  let r=db.regions.find(x=>x.id===db.selectedRegionId);
  if(!r) return;
  let rows=[];
  if(type==='people'){
    rows=scopedPeople().filter(p=>p.regiaoId===r.id).map(p=>({
      nome:p.nome||'',telefone:p.telefone||'',email:p.email||'',regiaoMoradia:rname(p.regiaoId),regiaoVoto:rname(p.regiaoVotoId),grupo:p.grupo||'',funcao:p.funcao||'',status:contactLabel(p.contatoStatus||'ativo'),ultimoContato:p.ultimoContato||'',proximoContato:p.proximoContato||'',descricao:p.descricao||''
    }));
  }else{
    rows=scopedPeople().filter(p=>p.regiaoId===r.id && isLeadershipPerson(p)).map(p=>({
      tipo:'Liderança',nome:p.nome||'',telefone:p.telefone||'',email:p.email||'',regiaoMoradia:rname(p.regiaoId),regiaoVoto:rname(p.regiaoVotoId),coordenador:coordName(p.coordenadorId),funcao:p.funcao||'',status:contactLabel(p.contatoStatus||'ativo'),descricao:p.descricao||''
    }));
  }
  if(!rows.length) return toast('Não há dados para exportar.');
  let headers=Object.keys(rows[0]);
  let csv=[headers.join(';'),...rows.map(row=>headers.map(h=>`"${String(row[h]??'').replaceAll('"','""')}"`).join(';'))].join('\n');
  let blob=new Blob(["\ufeff"+csv],{type:'text/csv;charset=utf-8'});
  let url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=`${type}-${(r.nome||'regiao').replaceAll(' ','_')}.csv`;a.click();URL.revokeObjectURL(url);
}

function downloadCsv(filename,rows){
  if(!rows.length) return toast('Não há dados para exportar.');
  let headers=Object.keys(rows[0]);
  let csv=[headers.join(';'),...rows.map(row=>headers.map(h=>`"${String(row[h]??'').replaceAll('"','""')}"`).join(';'))].join('\n');
  let blob=new Blob(["\ufeff"+csv],{type:'text/csv;charset=utf-8'});
  let url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;
  a.download=filename;
  a.click();
  URL.revokeObjectURL(url);
}
function agendaItems(limit=0){
  let contacts=scopedPeople().filter(p=>p.proximoContato).map(p=>({
    tipo:'Contato',
    data:p.proximoContato,
    titulo:p.nome||'Contato sem nome',
    local:rname(p.regiaoId),
    responsavel:coordName(p.coordenadorId),
    status:contactLabel(p.contatoStatus||'ativo'),
    observacao:p.motivoContato||p.descricao||''
  }));
  let events=scopedEvents().filter(e=>(e.status||'programado')!=='cancelado').map(e=>{
    let p=db.people.find(x=>x.id===e.apoiadorId);
    return {
      tipo:'Evento',
      data:e.data||'',
      titulo:e.titulo||'Evento sem título',
      local:e.local||rname(e.regiaoId),
      responsavel:p?.nome||'Agenda geral',
      status:eventLabel(e.status||'programado'),
      observacao:e.motivoStatus||e.msg||''
    };
  });
  let rows=[...contacts,...events].sort((a,b)=>String(a.data||'9999').localeCompare(String(b.data||'9999')));
  return limit?rows.slice(0,limit):rows;
}
function agendaTable(rows,empty='Nenhum item na agenda.'){
  return rows.length?`<div class="tableWrap"><table><thead><tr><th>Tipo</th><th>Data</th><th>Nome/compromisso</th><th>Local ou região</th><th>Responsável</th><th>Status</th></tr></thead><tbody>${rows.map(item=>`<tr><td><span class="badge ${item.tipo==='Evento'?'bInfo':'bNeutral'}">${esc(item.tipo)}</span></td><td>${fdate(item.data)}</td><td><b>${esc(item.titulo)}</b><br><small>${esc(item.observacao||'')}</small></td><td>${esc(item.local||'-')}</td><td>${esc(item.responsavel||'-')}</td><td>${esc(item.status||'-')}</td></tr>`).join('')}</tbody></table></div>`:`<div class="empty">${empty}</div>`;
}
function exportAgendaCsv(){downloadCsv('agenda-local.csv',agendaItems().map(x=>({tipo:x.tipo,data:x.data,titulo:x.titulo,local:x.local,responsavel:x.responsavel,status:x.status,observacao:x.observacao})))}
function exportPeopleCsv(){
  downloadCsv('pessoas-cadastradas.csv',scopedPeople().map(p=>({
    nome:p.nome||'',telefone:p.telefone||'',email:p.email||'',regiaoMoradia:rname(p.regiaoId),regiaoVoto:rname(p.regiaoVotoId),coordenador:coordName(p.coordenadorId),grupo:p.grupo||'',funcao:p.funcao||'',status:contactLabel(p.contatoStatus||'ativo'),ultimoContato:p.ultimoContato||'',proximoContato:p.proximoContato||'',descricao:p.descricao||''
  })));
}
function exportPopulationCsv(){
  downloadCsv('populacao-vinculada.csv',(db.populationMembers||[]).map(m=>{
    let p=db.people.find(x=>x.id===m.apoiadorId);
    return {nome:m.nome||'',telefone:m.telefone||'',email:m.email||'',apoiador:p?.nome||'',regiaoMoradia:rname(m.regiaoId),regiaoVoto:rname(m.regiaoVotoId),status:m.validacao||'',origem:m.convidadoPor||m.origem||'',motivo:m.motivo||'',criadoEm:m.criadoEm||''};
  }));
}
function exportEventsCsv(){
  downloadCsv('eventos-agenda.csv',scopedEvents().map(e=>{
    let p=db.people.find(x=>x.id===e.apoiadorId);
    return {titulo:e.titulo||'',data:e.data||'',local:e.local||'',regiao:rname(e.regiaoId),apoiador:p?.nome||'',grupo:e.grupoAlvo||'',funcao:e.funcaoAlvo||'',status:eventLabel(e.status||'programado'),presencas:(e.attendance||[]).length,cadastros:(db.populationMembers||[]).filter(m=>m.eventoOrigemId===e.id).length,observacao:e.msg||e.motivoStatus||''};
  }));
}

function contactLabel(s){return ({ativo:'Ativo para contato',em_observacao:'Em observação',inativo:'Inativo',nao_contatar:'Não contatar'})[s]||'Ativo para contato'}
function contactBadge(p){let s=p.contatoStatus||'ativo';let cls=s==='ativo'?'bActive':s==='em_observacao'?'bWarn':s==='nao_contatar'?'bOff':'bMuted';return `<span class="badge ${cls}">${contactLabel(s)}</span>`}
function isContactable(p){return p.aceitaWhatsApp && ['ativo','em_observacao'].includes(p.contatoStatus||'ativo')}
function supporterSelect(name,sel=''){let people=scopedPeople().filter(p=>!['inativo','nao_contatar'].includes(p.contatoStatus||'ativo'));return `<select name="${name}" required><option value="">Selecione um apoiador</option>${people.map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(p.nome)} - ${esc(rname(p.regiaoId))}</option>`).join('')}</select>`}
function memberStatusBadge(status){let cls=status==='validado'?'bActive':status==='suspeito'?'bWarn':status==='rejeitado'?'bOff':'bMuted';let label={validado:'Validado',suspeito:'Suspeito',rejeitado:'Rejeitado',pendente:'Pendente'}[status]||'Pendente';return `<span class="badge ${cls}">${label}</span>`}
function normalizePhone(v){return String(v||'').replace(/\D/g,'')}
function memberRisk(nome,telefone,apoiadorId,currentId=''){
  let risk=0, reasons=[];
  let phone=normalizePhone(telefone);
  if(!phone || phone.length<10){risk+=2;reasons.push('telefone incompleto');}
  if(String(nome||'').trim().split(/\s+/).length<2){risk+=1;reasons.push('nome sem sobrenome');}
  if(phoneExists(phone,'member',currentId)){risk+=3;reasons.push('telefone já cadastrado em outro cadastro');}
  if(!db.people.some(p=>p.id===apoiadorId)){risk+=2;reasons.push('apoiador não encontrado');}
  return {risk,reasons};
}
function influenceCount(apoiadorId){return (db.populationMembers||[]).filter(m=>m.apoiadorId===apoiadorId && m.validacao==='validado').length}
function contactHint(p){
  if((p.contatoStatus||'ativo')==='nao_contatar') return 'Bloqueado para novas abordagens.';
  if((p.contatoStatus||'ativo')==='inativo') return 'Não priorizar contato agora.';
  if(Number(p.tentativasSemResposta||0)>=3) return 'Muitas tentativas sem resposta.';
  if(!p.aceitaWhatsApp) return 'Sem autorização de contato.';
  return '';
}
function contactSelect(name,val='ativo'){return `<select name="${name}"><option value="ativo" ${val==='ativo'?'selected':''}>Ativo para contato</option><option value="em_observacao" ${val==='em_observacao'?'selected':''}>Em observação</option><option value="inativo" ${val==='inativo'?'selected':''}>Inativo</option><option value="nao_contatar" ${val==='nao_contatar'?'selected':''}>Não contatar</option></select>`}
function eventLabel(s){return ({programado:'Programado',adiado:'Adiado',cancelado:'Cancelado',realizado:'Realizado'})[s]||'Programado'}
function eventBadge(e){let s=e.status||'programado';let cls=s==='programado'?'bActive':s==='adiado'?'bWarn':s==='cancelado'?'bOff':'bNeutral';return `<span class="badge ${cls}">${eventLabel(s)}</span>`}

function allowScreen(s){
  return isAdmin()&&(ADMIN_SCREENS.includes(s)||s==='details');
}
function go(s){if(!allowScreen(s)){toast('Sem permissão para acessar esta área.');return}db.screen=s;if(window.matchMedia('(max-width: 760px)').matches)sidebarOpen=false;save();render()}
function goPeopleTab(tab='people'){
  personTab=tab==='coord'&&canManageCoordinators()?'coord':'people';
  go('people');
}
function firstScreen(){return 'dashboard'}
function toggleSidebar(){sidebarOpen=!sidebarOpen;render()}
function openDetail(type,id,from=db.screen){
  db.detailType=type;
  db.detailId=id;
  db.detailFrom=from==='details'?'people':from;
  db.screen='details';
  if(window.matchMedia('(max-width: 760px)').matches)sidebarOpen=false;
  save();render();
}
function backFromDetail(){
  db.screen=ADMIN_SCREENS.includes(db.detailFrom)?db.detailFrom:'people';
  save();render();
}

function renderLoading(){
  document.getElementById('root').innerHTML=`<section class="loadingPage">
    <div class="loadingCard">
      <div class="brand"><div class="logo">DF</div><div><h2>Agenda Local</h2><small>Organizador e planilhas</small></div></div>
      <div class="notice">${esc(localDbMessage)}</div>
    </div>
  </section>`;
}
function render(){
  if(!localDbReady)return renderLoading();
  prepareLocalAdminStore(false);
  if(!allowScreen(db.screen)) db.screen=firstScreen();
  app();
}
const iconSvg={
  dashboard:`<path d="M3 13h8V3H3v10Z"></path><path d="M13 21h8V11h-8v10Z"></path><path d="M13 3h8v6h-8V3Z"></path><path d="M3 21h8v-6H3v6Z"></path>`,
  regions:`<path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z"></path><path d="M9 3v15"></path><path d="M15 6v15"></path>`,
  people:`<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>`,
  user:`<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle>`,
  events:`<rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h18"></path>`,
  whatsapp:`<path d="M20.5 11.5a8.5 8.5 0 0 1-12.38 7.56L3 20.5l1.44-4.95A8.5 8.5 0 1 1 20.5 11.5Z"></path><path d="M8.5 8.8c.5 3 2.2 4.7 5 5.6l1.4-1.3 2 .5"></path>`,
  database:`<ellipse cx="12" cy="5" rx="8" ry="3"></ellipse><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5"></path><path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"></path>`,
  menu:`<path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h16"></path>`,
  close:`<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>`,
  back:`<path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path>`,
  edit:`<path d="M12 20h9"></path><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"></path>`,
  save:`<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"></path><path d="M17 21v-8H7v8"></path><path d="M7 3v5h8"></path>`,
  plus:`<path d="M12 5v14"></path><path d="M5 12h14"></path>`,
  download:`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="M7 10l5 5 5-5"></path><path d="M12 15V3"></path>`,
  upload:`<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="M17 8l-5-5-5 5"></path><path d="M12 3v12"></path>`,
  reset:`<path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 3v6h6"></path>`,
  chart:`<path d="M3 3v18h18"></path><path d="M7 15l4-4 3 3 5-7"></path>`,
  check:`<path d="M20 6 9 17l-5-5"></path>`,
  alert:`<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path>`,
  phone:`<path d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.22a2 2 0 0 1 2.11-.45c.9.31 1.84.53 2.8.66A2 2 0 0 1 22 16.9Z"></path>`,
  info:`<circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path>`
};
function icon(name,extra=''){
  return `<svg class="uiIcon${extra?` ${extra}`:''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${iconSvg[name]||iconSvg.info}</svg>`;
}
function iconLabel(name,label){return `${icon(name)}<span>${label}</span>`}
function metricIconFor(label){
  let l=String(label||'').toLowerCase();
  if(l.includes('evento'))return 'events';
  if(l.includes('regi'))return 'regions';
  if(l.includes('coordenador')||l.includes('apoiador')||l.includes('lideran')||l.includes('popula'))return 'people';
  if(l.includes('contato')||l.includes('whatsapp'))return 'phone';
  if(l.includes('banco')||l.includes('backup')||l.includes('registro')||l.includes('tamanho'))return 'database';
  if(l.includes('risco')||l.includes('pendente')||l.includes('suspeito'))return 'alert';
  if(l.includes('validado')||l.includes('presen'))return 'check';
  return 'chart';
}
function metricCard(label,value,ico='',hint=''){
  return `<div class="metric"><div class="metricHead">${icon(ico||metricIconFor(label))}<span>${esc(label)}</span></div><strong>${value}</strong>${hint?`<small class="mini">${esc(hint)}</small>`:''}</div>`;
}
function actionButton(kind,ico,label,attrs=''){
  return `<button class="btn ${kind}" type="button" ${attrs}>${iconLabel(ico,label)}</button>`;
}
function nav(s,ico,label,perm){return has(perm)?`<button class="nav ${db.screen===s?'active':''}" onclick="go('${s}')">${iconLabel(ico,label)}</button>`:''}
function navEvents(){return canAccessEvents()?`<button class="nav ${db.screen==='events'?'active':''}" onclick="go('events')">${iconLabel('events','Eventos')}</button>`:''}
function app(){
  let u=user();
  document.getElementById('root').innerHTML=`<div class="app ${sidebarOpen?'sidebar-open':'sidebar-closed'}">
    <aside aria-label="Menu lateral">
      <button class="sidebar-close" type="button" onclick="toggleSidebar()">${iconLabel('close','Fechar menu')}</button>
      <div class="brand"><div class="logo">DF</div><div><h2>Agenda Local</h2><small>Organizador e planilhas</small></div></div>
      <div class="userBox"><b>${esc(u.nome)}</b><br><span class="role">Administrador local</span></div>
      <nav>
        ${nav('dashboard','dashboard','Início','viewDashboard')}
        ${nav('regions','regions','Regiões e locais','manageRegions')}
        ${nav('people','people','Pessoas','managePeople')}
        ${navEvents()}
        ${nav('automations','chart','Agenda e planilhas','manageAutomations')}
        ${nav('data','database','Dados locais','manageLocalData')}
      </nav>
      <div class="signatureSeal">
        <span>Desenvolvido por</span>
        <b>${esc(APP_AUTHOR)}</b>
        <small>${esc(APP_SIGNATURE)}</small>
      </div>
    </aside>
    <main><button class="sidebar-toggle" type="button" onclick="toggleSidebar()" aria-label="${sidebarOpen?'Fechar menu':'Abrir menu'}" aria-expanded="${sidebarOpen}">${icon('menu')}</button>${renderTopbar()}${content()}</main>
  </div>`;
}
function renderTopbar(){
  let t={
    dashboard:['Painel inicial','Resumo da agenda local e dos cadastros.'],
    regions:['Regiões e locais','Dados por região com tabelas exportáveis.'],
    people:['Pessoas e coordenadores','Cadastros manuais organizados para consulta e planilha.'],
    events:['Agenda de eventos','Compromissos, reuniões e atividades cadastradas manualmente.'],
    automations:['Agenda e planilhas','Próximos retornos, compromissos e exportações CSV.'],
    data:['Dados locais','Backup, importação e manutenção dos dados salvos neste navegador.'],
    details:detailTopbarTitle()
  }[db.screen];
  return `<div class="top"><div><h1>${t[0]}</h1></div><span class="badge bNeutral">Admin local</span></div>`
}
function content(){
  return db.screen==='dashboard'?dashboard():db.screen==='regions'?regions():db.screen==='people'?people():db.screen==='events'?events():db.screen==='automations'?agendaPlanilhas():db.screen==='details'?detailPage():localData();
}
function detailTopbarTitle(){
  let type=db.detailType;
  if(type==='coordinator'){
    let c=db.coordinators.find(x=>x.id===db.detailId);
    return [c?.nome||'Coordenador','Dados relacionados, gráficos e apoiadores vinculados.'];
  }
  if(type==='person'){
    let p=db.people.find(x=>x.id===db.detailId);
    return [p?.nome||'Pessoa','Ficha completa, influência, eventos e população relacionada.'];
  }
  if(type==='member'){
    let m=(db.populationMembers||[]).find(x=>x.id===db.detailId);
    return [m?.nome||'População','Dados do cadastro, origem do convite e vínculo com apoiador.'];
  }
  if(type==='event'){
    let e=db.events.find(x=>x.id===db.detailId);
    return [e?.titulo||'Evento','Dados do evento, presença, cadastros e automação relacionada.'];
  }
  return ['Detalhes','Visualização completa do registro selecionado.'];
}
function detailMetric(label,value,hint='',ico=''){
  return metricCard(label,value,ico,hint);
}
function detailField(label,value){
  return `<div class="detailField"><small>${esc(label)}</small><b>${esc(value||'-')}</b></div>`;
}
function detailBar(label,value,total){
  let pct=total?Math.round((Number(value||0)/total)*100):0;
  return `<div class="barItem"><div><b>${esc(label)}</b><span>${n(value)} (${pct}%)</span></div><i><em style="width:${Math.min(100,pct)}%"></em></i></div>`;
}
function detailChart(title,items){
  let total=items.reduce((s,x)=>s+Number(x[1]||0),0);
  return `<section class="card"><h2>${esc(title)}</h2><div class="barList">${items.length?items.map(x=>detailBar(x[0],x[1],total)).join(''):'<div class="empty">Sem dados para montar gráfico.</div>'}</div></section>`;
}
function detailLayout(actions,metrics,columns){
  return `<div class="detailPage">
    <div class="toolbar detailActions">${actionButton('light','back','Voltar',`onclick="backFromDetail()"`)}${actions}</div>
    <div class="grid g4">${metrics.join('')}</div>
    <div class="grid g2" style="margin-top:16px">${columns.join('')}</div>
  </div>`;
}
function detailPage(){
  if(db.detailType==='coordinator')return coordinatorDetail(db.detailId);
  if(db.detailType==='person')return personDetail(db.detailId);
  if(db.detailType==='member')return memberDetail(db.detailId);
  if(db.detailType==='event')return eventDetail(db.detailId);
  return `<div class="empty"><p>Registro não encontrado.</p>${actionButton('light','back','Voltar',`onclick="backFromDetail()"`)}</div>`;
}
function coordinatorDetail(cid){
  let c=db.coordinators.find(x=>x.id===cid);
  if(!c)return `<div class="empty">Coordenador não encontrado.</div>`;
  let supporters=db.people.filter(p=>p.coordenadorId===cid);
  let ids=new Set(supporters.map(p=>p.id));
  let members=(db.populationMembers||[]).filter(m=>ids.has(m.apoiadorId));
  let events=db.events.filter(e=>ids.has(e.apoiadorId));
  let regions=db.regions.filter(r=>regionCoordinatorIds(r).includes(cid)||r.id===c.regiaoId);
  let active=supporters.filter(p=>['ativo','em_observacao'].includes(p.contatoStatus||'ativo')).length;
  let blocked=supporters.filter(p=>['inativo','nao_contatar'].includes(p.contatoStatus||'ativo')).length;
  let leaders=supporters.filter(isLeadershipPerson);
  let validMembers=members.filter(m=>m.validacao==='validado').length;
  let influenceRows=supporters.map(p=>[p.nome,influenceCount(p.id)]).sort((a,b)=>b[1]-a[1]).slice(0,6);
  return detailLayout(
    actionButton('primary','edit','Editar coordenador',`onclick="editCoord('${cid}')"`),
    [
      detailMetric('Apoiadores',supporters.length),
      detailMetric('Lideranças',leaders.length),
      detailMetric('População vinculada',members.length),
      detailMetric('Eventos vinculados',events.length)
    ],
    [
      `<section class="card"><h2>Dados do coordenador</h2><div class="detailGrid">
        ${detailField('Nome',c.nome)}${detailField('Telefone',c.telefone)}${detailField('E-mail',c.email)}${detailField('Função',c.funcao)}
        ${detailField('Região principal',rname(c.regiaoId))}${detailField('Regiões vinculadas',regions.map(r=>r.nome).join(', ')||'-')}
      </div><p class="detailText">${esc(c.descricao||'Sem descrição cadastrada.')}</p></section>`,
      detailChart('Situação dos apoiadores',[
        ['Ativos/observação',active],
        ['Inativos/não contatar',blocked],
        ['Lideranças',leaders.length],
        ['População validada',validMembers]
      ]),
      detailChart('Influência por apoiador',influenceRows),
      `<section class="card wideDetail"><div class="toolbar"><h2>Apoiadores relacionados</h2><span class="badge bNeutral">${supporters.length}</span></div>
        <div class="tableWrap"><table><thead><tr><th>Nome</th><th>Região</th><th>Grupo/Função</th><th>Status</th><th>Influência</th></tr></thead><tbody>${supporters.length?supporters.map(p=>`<tr class="editableRow" onclick="openDetail('person','${p.id}','details')"><td><b>${esc(p.nome)}</b><br><small>${esc(p.telefone||'-')}</small></td><td>${rname(p.regiaoId)}<br><small>Vota: ${p.regiaoVotoId?rname(p.regiaoVotoId):'Não informado'}</small></td><td>${esc(p.grupo||'-')}<br><small>${esc(p.funcao||'-')}</small></td><td>${contactBadge(p)}</td><td><span class="badge bInfo">${influenceCount(p.id)} membro(s)</span></td></tr>`).join(''):'<tr><td colspan="5"><div class="empty">Nenhum apoiador vinculado.</div></td></tr>'}</tbody></table></div>
      </section>`,
      `<section class="card wideDetail"><div class="toolbar"><h2>Eventos dos apoiadores</h2><span class="badge bNeutral">${events.length}</span></div>
        <div class="tableWrap"><table><thead><tr><th>Evento</th><th>Apoiador</th><th>Status</th><th>Presenças</th></tr></thead><tbody>${events.length?events.map(e=>{let p=db.people.find(x=>x.id===e.apoiadorId);return `<tr class="editableRow" onclick="openDetail('event','${e.id}','details')"><td><b>${esc(e.titulo)}</b><br><small>${fdate(e.data)} • ${esc(e.local||'-')}</small></td><td>${esc(p?.nome||'Global')}</td><td>${eventBadge(e)}</td><td><span class="badge bInfo">${(e.attendance||[]).length}</span></td></tr>`}).join(''):'<tr><td colspan="4"><div class="empty">Nenhum evento vinculado.</div></td></tr>'}</tbody></table></div>
      </section>`
    ]
  );
}
function personDetail(pid){
  let p=db.people.find(x=>x.id===pid);
  if(!p)return `<div class="empty">Pessoa não encontrada.</div>`;
  let members=(db.populationMembers||[]).filter(m=>m.apoiadorId===pid);
  let events=db.events.filter(e=>e.apoiadorId===pid);
  let coord=db.coordinators.find(c=>c.id===p.coordenadorId);
  let valid=members.filter(m=>m.validacao==='validado').length;
  let pending=members.filter(m=>['pendente','suspeito'].includes(m.validacao)).length;
  return detailLayout(
    `${actionButton('success','phone','Registrar contato',`onclick="registerContact('${pid}')"`)}${actionButton('primary','edit','Editar cadastro',`onclick="editPerson('${pid}')"`)} `,
    [
      detailMetric('População vinculada',members.length),
      detailMetric('Validados',valid),
      detailMetric('Eventos',events.length),
      detailMetric('Tentativas sem resposta',Number(p.tentativasSemResposta||0))
    ],
    [
      `<section class="card"><h2>Ficha da pessoa</h2><div class="detailGrid">
        ${detailField('Nome',p.nome)}${detailField('Telefone',p.telefone)}${detailField('E-mail',p.email)}${detailField('Coordenador',coord?.nome||'Sem coordenador')}
        ${detailField('Mora/atua',rname(p.regiaoId))}${detailField('Vota em',p.regiaoVotoId?rname(p.regiaoVotoId):'Não informado')}${detailField('Grupo',p.grupo)}${detailField('Função',p.funcao)}
      </div><p class="detailText">${esc(p.descricao||'Sem descrição cadastrada.')}</p><div>${contactBadge(p)}</div></section>`,
      detailChart('Validação da influência',[
        ['Validados',valid],
        ['Pendentes/suspeitos',pending],
        ['Rejeitados',members.filter(m=>m.validacao==='rejeitado').length]
      ]),
      `<section class="card wideDetail"><div class="toolbar"><h2>População relacionada</h2><span class="badge bNeutral">${members.length}</span></div>
        <div class="tableWrap"><table><thead><tr><th>Pessoa</th><th>Mora/atua</th><th>Vota em</th><th>Status</th><th>Origem</th></tr></thead><tbody>${members.length?members.map(m=>`<tr class="editableRow" onclick="openDetail('member','${m.id}','details')"><td><b>${esc(m.nome)}</b><br><small>${esc(m.telefone||'-')}</small></td><td>${rname(m.regiaoId)}</td><td>${m.regiaoVotoId?rname(m.regiaoVotoId):'Não informado'}</td><td>${memberStatusBadge(m.validacao)}</td><td>${esc(m.convidadoPor||m.origem||'-')}</td></tr>`).join(''):'<tr><td colspan="5"><div class="empty">Nenhuma população vinculada.</div></td></tr>'}</tbody></table></div>
      </section>`,
      `<section class="card wideDetail"><div class="toolbar"><h2>Eventos relacionados</h2><span class="badge bNeutral">${events.length}</span></div>
        <div class="tableWrap"><table><thead><tr><th>Evento</th><th>Região</th><th>Status</th><th>Cadastros</th></tr></thead><tbody>${events.length?events.map(e=>`<tr class="editableRow" onclick="openDetail('event','${e.id}','details')"><td><b>${esc(e.titulo)}</b><br><small>${fdate(e.data)} • ${esc(e.local||'-')}</small></td><td>${rname(e.regiaoId)}</td><td>${eventBadge(e)}</td><td><span class="badge bNeutral">${members.filter(m=>m.eventoOrigemId===e.id).length}</span></td></tr>`).join(''):'<tr><td colspan="4"><div class="empty">Nenhum evento vinculado.</div></td></tr>'}</tbody></table></div>
      </section>`,
      `<section class="card"><h2>Histórico de contatos</h2><div class="list">${(p.historicoContato||[]).length?(p.historicoContato||[]).map(h=>`<div class="item"><b>${esc(h.resultado||'-')}</b><br><small>${esc(h.data||'-')} • ${esc(h.obs||'Sem observação')}</small></div>`).join(''):'<div class="empty">Nenhum contato registrado.</div>'}</div></section>`
    ]
  );
}
function memberDetail(mid){
  let m=(db.populationMembers||[]).find(x=>x.id===mid);
  if(!m)return `<div class="empty">Registro de população não encontrado.</div>`;
  let p=db.people.find(x=>x.id===m.apoiadorId);
  let e=db.events.find(x=>x.id===m.eventoOrigemId);
  return detailLayout(
    actionButton('primary','edit','Editar/validar',`onclick="editPopulationMember('${mid}')"`),
    [
      detailMetric('Risco',Number(m.risco||0)),
      detailMetric('Status',memberStatusBadge(m.validacao)),
      detailMetric('Conferência',m.validacao||'pendente'),
      detailMetric('Criado em',esc(m.criadoEm||'-'))
    ],
    [
      `<section class="card"><h2>Dados da população</h2><div class="detailGrid">
        ${detailField('Nome',m.nome)}${detailField('Telefone',m.telefone)}${detailField('E-mail',m.email)}${detailField('Apoiador',p?.nome||'Apoiador removido')}
        ${detailField('Mora/atua',rname(m.regiaoId))}${detailField('Vota em',m.regiaoVotoId?rname(m.regiaoVotoId):'Não informado')}${detailField('Origem',m.origem)}${detailField('Indicação',m.convidadoPor||'-')}
      </div><p class="detailText">${esc(m.motivo||'Sem motivo cadastrado.')}</p></section>`,
      `<section class="card"><h2>Relacionamentos</h2><div class="list">
        ${p?`<button class="item detailLink" type="button" onclick="openDetail('person','${p.id}','details')"><b>Apoiador</b><br><small>${esc(p.nome)} • ${esc(p.telefone||'-')}</small></button>`:'<div class="item"><b>Apoiador</b><br><small>Não encontrado.</small></div>'}
        ${e?`<button class="item detailLink" type="button" onclick="openDetail('event','${e.id}','details')"><b>Evento de origem</b><br><small>${esc(e.titulo)} • ${fdate(e.data)}</small></button>`:'<div class="item"><b>Evento de origem</b><br><small>Sem evento vinculado.</small></div>'}
      </div></section>`
    ]
  );
}
function eventDetail(eid){
  let e=db.events.find(x=>x.id===eid);
  if(!e)return `<div class="empty">Evento não encontrado.</div>`;
  let p=db.people.find(x=>x.id===e.apoiadorId);
  let members=(db.populationMembers||[]).filter(m=>m.eventoOrigemId===eid);
  let automation=db.automations.find(a=>a.eventoId===eid);
  let attendance=e.attendance||[];
  return detailLayout(
    actionButton('primary','edit','Editar evento',`onclick="editEvent('${eid}')"`),
    [
      detailMetric('Presenças',attendance.length),
      detailMetric('Cadastros pelo evento',members.length),
      detailMetric('Status',eventBadge(e)),
      detailMetric('Lembrete',`${Number(e.dias||0)} dia(s)`)
    ],
    [
      `<section class="card"><h2>Dados do evento</h2><div class="detailGrid">
        ${detailField('Título',e.titulo)}${detailField('Data',fdate(e.data))}${detailField('Local',e.local)}${detailField('Região',rname(e.regiaoId))}
        ${detailField('Contato relacionado',p?.nome||'Agenda geral')}${detailField('Público',`${e.grupoAlvo||'Todos'} / ${e.funcaoAlvo||'Todos'}`)}${detailField('Lembrete interno',`${Number(e.dias||0)} dia(s) antes`)}
      </div><p class="detailText">${esc(e.msg||'Sem observações cadastradas.')}</p></section>`,
      detailChart('Resultado do evento',[
        ['Presenças',attendance.length],
        ['Cadastros',members.length],
        ['Validados',members.filter(m=>m.validacao==='validado').length],
        ['Pendentes/suspeitos',members.filter(m=>['pendente','suspeito'].includes(m.validacao)).length]
      ]),
      `<section class="card wideDetail"><div class="toolbar"><h2>Registros de presença</h2><span class="badge bNeutral">${attendance.length}</span></div>
        <div class="tableWrap"><table><thead><tr><th>Nome</th><th>Tipo</th><th>Horário</th></tr></thead><tbody>${attendance.length?attendance.map(a=>`<tr><td>${esc(a.nome)}</td><td>${esc(a.tipo)}</td><td>${fdate(a.checkedAt)}</td></tr>`).join(''):'<tr><td colspan="3"><div class="empty">Nenhuma presença marcada.</div></td></tr>'}</tbody></table></div>
      </section>`,
      `<section class="card wideDetail"><div class="toolbar"><h2>Cadastros vinculados ao evento</h2><span class="badge bNeutral">${members.length}</span></div>
        <div class="tableWrap"><table><thead><tr><th>Pessoa</th><th>Apoiador</th><th>Status</th><th>Região de voto</th></tr></thead><tbody>${members.length?members.map(m=>{let sp=db.people.find(x=>x.id===m.apoiadorId);return `<tr class="editableRow" onclick="openDetail('member','${m.id}','details')"><td><b>${esc(m.nome)}</b><br><small>${esc(m.telefone||'-')}</small></td><td>${esc(sp?.nome||'Apoiador removido')}</td><td>${memberStatusBadge(m.validacao)}</td><td>${m.regiaoVotoId?rname(m.regiaoVotoId):'Não informado'}</td></tr>`}).join(''):'<tr><td colspan="4"><div class="empty">Nenhum cadastro gerado.</div></td></tr>'}</tbody></table></div>
      </section>`,
      `<section class="card"><h2>Lembrete interno</h2>${automation?`<div class="list"><div class="item"><b>${automation.ativo?'Ativo':'Pausado'}</b><br><small>${esc(automation.previa||preview(automation))}</small></div><div class="item"><b>Filtro</b><br><small>${esc(rname(automation.regiaoId))} • ${esc(automation.grupoAlvo)} • ${esc(automation.funcaoAlvo)}</small></div></div>`:'<div class="empty">Nenhum lembrete vinculado.</div>'}</section>`
    ]
  );
}
function dashboard(){
  let peopleBase=scopedPeople();
  let membersBase=scopedPopulationMembers();
  let regionsBase=scopedRegions();
  let agenda=agendaItems(6);
  let meta=regionsBase.reduce((s,r)=>s+Number(r.meta||0),0), pop=regionsBase.reduce((s,r)=>s+Number(r.populacao||0),0);
  let contatosAtivos=peopleBase.filter(p=>['ativo','em_observacao'].includes(p.contatoStatus||'ativo')).length;
  let naoContatar=peopleBase.filter(p=>['inativo','nao_contatar'].includes(p.contatoStatus||'ativo')).length;
  let eventosPendentes=db.events.filter(e=>['programado','adiado'].includes(e.status||'programado')).length;
  return `<div class="grid g4">
    ${metricCard('Regiões',regionsBase.length,'regions')}
    ${metricCard('Contatos ativos',contatosAtivos,'phone')}
    ${metricCard('Não priorizar contato',naoContatar,'alert')}
    ${metricCard('Eventos pendentes',isAdmin()?eventosPendentes:0,'events')}
  </div>
  <div class="quickActions">
    ${actionButton('primary','people','Cadastrar apoiador',`onclick="goPeopleTab('people')"`) }
    ${canManageCoordinators()?actionButton('light','user','Cadastrar coordenador',`onclick="goPeopleTab('coord')"`):''}
    ${actionButton('light','events','Novo evento',`onclick="go('events')"`) }
    ${actionButton('light','chart','Ver agenda e planilhas',`onclick="go('automations')"`) }
  </div>
  <div class="grid g2" style="margin-top:16px">
    <div class="card"><h2>Regiões</h2><div class="regionSummaryList">
      ${regionsBase.length?regionsBase.map(r=>{let apoiadores=peopleBase.filter(p=>p.regiaoId===r.id&&!isLeadershipPerson(p)).length,eleitores=registeredVoters(r.id,peopleBase,membersBase);return `<button class="regionSummaryItem" type="button" onclick="regionModal('${r.id}')"><span><b>${esc(r.nome)}</b><small>Coordenador(es): ${esc(visibleRegionCoordinatorNames(r))}</small></span><span><small>Apoiadores</small><strong>${apoiadores}</strong></span><span><small>Eleitores cadastrados</small><strong>${n(eleitores)}</strong></span><span><small>Meta</small><strong>${n(r.meta)}</strong></span></button>`}).join(''):'<div class="empty">Nenhuma região disponível.</div>'}
    </div></div>
    <div class="card"><div class="toolbar"><h2>Agenda próxima</h2><button class="btn light sm" type="button" onclick="go('automations')">${iconLabel('chart','Abrir agenda')}</button></div>
      ${agendaTable(agenda,'Nenhum contato ou evento agendado.')}
    </div>
  </div>`
}
function regions(){
  let availableRegions=scopedRegions();
  let r=availableRegions.find(x=>x.id===db.selectedRegionId)||availableRegions[0];
  if(!r)return `<div class="empty">Nenhuma região cadastrada.</div>`;
  let scopedMembers=scopedPopulationMembers(),
      eleitoresCadastrados=registeredVoters(r.id,scopedPeople(),scopedMembers),
      ps=scopedPeople().filter(p=>p.regiaoId===r.id),
      ev=db.events.filter(e=>e.regiaoId===r.id);
  let apoiadores=ps.filter(p=>!isLeadershipPerson(p));
  let liderancas=ps.filter(isLeadershipPerson).map(p=>({origem:'Liderança',id:p.id,nome:p.nome,telefone:p.telefone,email:p.email,coordenador:coordName(p.coordenadorId),funcao:p.funcao,status:contactLabel(p.contatoStatus||'ativo'),descricao:p.descricao||'',entity:'person'}));

  return `<div class="regionContent">
    <section class="card regionSelector"><div class="toolbar"><h2>Selecionar região</h2><button class="btn primary sm" onclick="regionModal()">+ Nova</button></div>
      <div class="list">${availableRegions.map(x=>{let apoiadoresRegiao=scopedPeople().filter(p=>p.regiaoId===x.id&&!isLeadershipPerson(p)).length;return `<div class="item ${x.id===r.id?'active':''}" onclick="db.selectedRegionId='${x.id}';save();render()"><b>${esc(x.nome)}</b><br><small>${apoiadoresRegiao} apoiador(es) • ${esc(visibleRegionCoordinatorNames(x))}</small></div>`}).join('')}</div>
    </section>

      <section class="card regionHero">
        <div class="toolbar"><div><h2>${esc(r.nome)}</h2><p style="color:var(--muted);margin:0">${esc(r.obs||'Sem observações')}</p></div><button class="btn light sm" onclick="regionModal('${r.id}')">Editar região</button></div>
        <div class="regionStats">
          <div class="metric"><span>Coordenador(es)</span><strong class="metricName">${esc(visibleRegionCoordinatorNames(r))}</strong></div>
          <div class="metric"><span>Apoiadores</span><strong>${apoiadores.length}</strong></div>
          <div class="metric"><span>Lideranças</span><strong>${liderancas.length}</strong></div>
          <div class="metric"><span>Total de contatos</span><strong>${ps.length}</strong></div>
          <div class="metric"><span>População</span><strong>${n(r.populacao)}</strong></div>
          <div class="metric"><span>Eleitores cadastrados</span><strong>${n(eleitoresCadastrados)}</strong></div>
          <div class="metric"><span>Meta</span><strong>${n(r.meta)}</strong></div>
        </div>
      </section>

      <div class="regionOverview">
        <div class="card"><h3>Resumo de contato</h3>
          <div class="grid g2">
            <div class="item"><b>${ps.filter(p=>['ativo','em_observacao'].includes(p.contatoStatus||'ativo')).length}</b><br><small>Contatos úteis</small></div>
            <div class="item"><b>${ps.filter(p=>(p.contatoStatus||'ativo')==='nao_contatar').length}</b><br><small>Não contatar</small></div>
          </div>
        </div>
        <div class="card"><h3>Eventos da região</h3>${ev.length?ev.map(e=>`<div class="item"><b>${esc(e.titulo)}</b> ${eventBadge(e)}<br><small>${fdate(e.data)} • ${esc(e.local)}</small></div>`).join(''):'<div class="empty">Nenhum evento vinculado.</div>'}</div>
      </div>

      <div class="card">
        <div class="sectionTitle">
          <div><h3 style="margin:0">Planilha de contatos cadastrados em ${esc(r.nome)}</h3><small style="color:var(--muted)">Lista todos os contatos/apoiadores vinculados à região selecionada.</small></div>
          <button class="btn light sm" onclick="exportRegionTable('people')">Exportar CSV</button>
        </div>
        ${ps.length?`<div class="tableWrap"><table class="spreadsheet"><thead><tr><th>Nome</th><th>Telefone</th><th>E-mail</th><th>Grupo</th><th>Função</th><th>Status</th><th>Último/próximo contato</th><th>Descrição</th></tr></thead><tbody>${ps.map(p=>`<tr class="editableRow" onclick="openDetail('person','${p.id}',db.screen)">
          <td><b>${esc(p.nome)}</b></td>
          <td>${esc(p.telefone||'-')}</td>
          <td>${esc(p.email||'-')}</td>
          <td>${esc(p.grupo||'-')}</td>
          <td>${esc(p.funcao||'-')}</td>
          <td>${contactBadge(p)}</td>
          <td><small>Último: ${p.ultimoContato?esc(p.ultimoContato):'não informado'}<br>Próximo: ${p.proximoContato?esc(p.proximoContato):'não definido'}</small></td>
          <td>${descCell('person',p.id,p.descricao||'')}</td>
        </tr>`).join('')}</tbody></table></div>`:'<div class="empty">Nenhum contato cadastrado nesta região.</div>'}
      </div>

      <div class="card">
        <div class="sectionTitle">
          <div><h3 style="margin:0">Planilha de lideranças em ${esc(r.nome)}</h3><small style="color:var(--muted)">Inclui apenas pessoas marcadas como liderança; coordenadores ficam em cadastro separado.</small></div>
          <button class="btn light sm" onclick="exportRegionTable('leadership')">Exportar CSV</button>
        </div>
        ${liderancas.length?`<div class="tableWrap"><table class="spreadsheet"><thead><tr><th>Origem</th><th>Nome</th><th>Telefone</th><th>E-mail</th><th>Coordenador</th><th>Função</th><th>Status</th><th>Descrição</th></tr></thead><tbody>${liderancas.map(l=>`<tr class="editableRow" onclick="openDetail('person','${l.id}',db.screen)">
          <td>${esc(l.origem)}</td>
          <td><b>${esc(l.nome||'-')}</b></td>
          <td>${esc(l.telefone||'-')}</td>
          <td>${esc(l.email||'-')}</td>
          <td>${esc(l.coordenador||'-')}</td>
          <td>${esc(l.funcao||'-')}</td>
          <td><span class="badge bNeutral">${esc(l.status||'-')}</span></td>
          <td>${descCell(l.entity,l.id,l.descricao||'')}</td>
        </tr>`).join('')}</tbody></table></div>`:'<div class="empty">Nenhuma liderança vinculada a esta região.</div>'}
      </div>

  </div>`
}
function regionModal(idr=''){
  let r=db.regions.find(x=>x.id===idr)||{};
  openModal(idr?'Editar região':'Nova região',`<form onsubmit="event.preventDefault();saveRegionForm(this,'${idr}')">
    <div class="field"><label>Nome da região</label><input name="nome" value="${esc(r.nome||'')}" required></div>
    <div class="row3"><div class="field"><label>População estimada</label><input name="populacao" type="number" value="${Number(r.populacao||0)}"></div><div class="field"><label>Eleitores cadastrados</label><input value="${registeredVoters(r.id||'')}" disabled><small class="mini">Calculado pelos cadastros que votam nesta região.</small></div><div class="field"><label>Meta de votos</label><input name="meta" type="number" value="${Number(r.meta||0)}"></div></div>
    <div class="field"><label>Coordenadores da região</label>${regionCoordinatorsEditor(r)}</div>
    <div class="field"><label>Observações</label><textarea name="obs">${esc(r.obs||'')}</textarea></div>
    <div class="modalActions"><button class="btn light" type="button" onclick="closeModal()">Cancelar</button><button class="btn primary">Salvar</button></div>
  </form>`);
}
function saveRegionForm(f,idr=''){
  let coordinatorIds=[...f.querySelectorAll('[name="coordenadorIds"]:checked')].map(x=>x.value);
  let data={nome:f.nome.value.trim(),populacao:Number(f.populacao.value||0),eleitores:registeredVoters(idr||''),meta:Number(f.meta.value||0),coordenadorIds:coordinatorIds,obs:f.obs.value.trim()};
  if(!data.nome)return toast('Nome da região é obrigatório.');
  let r=db.regions.find(x=>x.id===idr);
  if(r) Object.assign(r,data); else{let nr={id:id('reg'),...data};db.regions.push(nr);db.selectedRegionId=nr.id}
  save();closeModal();render();toast('Região salva.');
}
function regionSelect(name,sel='',empty=false){let regions=scopedRegions();let v=sel||db.selectedRegionId||regions[0]?.id||'';return `<select name="${name}">${empty?'<option value="">Nenhuma região</option>':''}${regions.map(r=>`<option value="${r.id}" ${r.id===v?'selected':''}>${esc(r.nome)}</option>`).join('')}</select>`}
function voteRegionSelect(name,sel=''){return `<select name="${name}"><option value="">Não informado</option>${db.regions.map(r=>`<option value="${r.id}" ${r.id===sel?'selected':''}>${esc(r.nome)}</option>`).join('')}</select>`}
function coordinatorSelect(name,sel='',empty=true){return `<select name="${name}">${empty?'<option value="">Sem coordenador</option>':''}${db.coordinators.map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${esc(c.nome)}</option>`).join('')}</select>`}
function regionCoordinatorsEditor(region){let selected=regionCoordinatorIds(region);return `<div class="permGrid">${db.coordinators.map(c=>`<label class="perm"><input type="checkbox" name="coordenadorIds" value="${c.id}" ${selected.includes(c.id)?'checked':''}><span><strong>${esc(c.nome)}</strong><small>${esc(c.email||'Sem e-mail')}</small></span></label>`).join('')}</div>`}
function coordName(id){return id?(db.coordinators.find(c=>c.id===id)?.nome||'Coordenador não encontrado'):'Sem coordenador'}
function leadershipCount(coordinatorId){return db.people.filter(p=>p.coordenadorId===coordinatorId && isLeadershipPerson(p)).length}
function attachCoordinatorToRegion(coordinatorId,regionId){
  let r=db.regions.find(x=>x.id===regionId);
  if(!r || !coordinatorId)return;
  let ids=regionCoordinatorIds(r);
  if(!ids.includes(coordinatorId)) ids.push(coordinatorId);
  r.coordenadorIds=ids;
}
function setPersonFilter(key,value){personFilters[key]=value;render()}
function clearPersonFilters(){personFilters={q:'',regiaoId:'',coordenadorId:'',status:'',tipo:''};render()}
function filteredPeople(){
  let q=norm(personFilters.q);
  return scopedPeople().filter(p=>{
    let hay=norm([p.nome,p.telefone,p.email,p.grupo,p.funcao,p.descricao,coordName(p.coordenadorId),rname(p.regiaoId),rname(p.regiaoVotoId)].join(' '));
    if(q && !hay.includes(q))return false;
    if(personFilters.regiaoId && p.regiaoId!==personFilters.regiaoId)return false;
    if(personFilters.coordenadorId && p.coordenadorId!==personFilters.coordenadorId)return false;
    if(personFilters.status && (p.contatoStatus||'ativo')!==personFilters.status)return false;
    if(personFilters.tipo==='lideranca' && !isLeadershipPerson(p))return false;
    if(personFilters.tipo==='apoiador' && isLeadershipPerson(p))return false;
    return true;
  });
}
function peopleFilters(){
  return `<div class="card filterPanel"><div class="field"><label>Pesquisar</label><input value="${esc(personFilters.q)}" oninput="setPersonFilter('q',this.value)" placeholder="Nome, telefone, e-mail, grupo, função..."></div>
    <div class="filterGrid">
      <div class="field"><label>Região</label><select onchange="setPersonFilter('regiaoId',this.value)"><option value="">Todas</option>${scopedRegions().map(r=>`<option value="${r.id}" ${personFilters.regiaoId===r.id?'selected':''}>${esc(r.nome)}</option>`).join('')}</select></div>
      <div class="field"><label>Coordenador</label><select onchange="setPersonFilter('coordenadorId',this.value)"><option value="">Todos</option>${db.coordinators.map(c=>`<option value="${c.id}" ${personFilters.coordenadorId===c.id?'selected':''}>${esc(c.nome)}</option>`).join('')}</select></div>
      <div class="field"><label>Status</label><select onchange="setPersonFilter('status',this.value)"><option value="">Todos</option><option value="ativo" ${personFilters.status==='ativo'?'selected':''}>Ativo</option><option value="em_observacao" ${personFilters.status==='em_observacao'?'selected':''}>Em observação</option><option value="inativo" ${personFilters.status==='inativo'?'selected':''}>Inativo</option><option value="nao_contatar" ${personFilters.status==='nao_contatar'?'selected':''}>Não contatar</option></select></div>
      <div class="field"><label>Tipo</label><select onchange="setPersonFilter('tipo',this.value)"><option value="">Todos</option><option value="lideranca" ${personFilters.tipo==='lideranca'?'selected':''}>Lideranças</option><option value="apoiador" ${personFilters.tipo==='apoiador'?'selected':''}>Apoiadores</option></select></div>
    </div>
    <div class="toolbar"><span class="mini">Use os filtros para encontrar pessoas sem alterar os dados cadastrados.</span><button class="btn light sm" type="button" onclick="clearPersonFilters()">Limpar filtros</button></div>
  </div>`;
}
function people(){
  if(!['people','population','coord'].includes(personTab)) personTab='people';
  return `<div class="toolbar"><div><button class="btn ${personTab==='people'?'primary':'light'}" onclick="personTab='people';render()">Apoiadores</button> <button class="btn ${personTab==='population'?'primary':'light'}" onclick="personTab='population';render()">População</button> ${canManageCoordinators()?`<button class="btn ${personTab==='coord'?'primary':'light'}" onclick="personTab='coord';render()">Coordenadores</button>`:''}</div></div>${personTab==='people'?supporters():personTab==='population'?population():coordinators()}`
}
function supporters(){
  let people=filteredPeople();
  let totalPeople=scopedPeople().length;
  return `<div class="supporters-layout"><form class="card" onsubmit="event.preventDefault();addPerson(this)"><h2>Novo apoiador/interessado</h2>
    <div class="row"><div class="field"><label>Nome</label><input name="nome" required></div><div class="field"><label>Telefone</label><input name="telefone"></div></div>
    <div class="row"><div class="field"><label>E-mail</label><input name="email" type="email"></div><div class="field"><label>Região onde mora/atua</label>${regionSelect('regiaoId')}</div></div>
    <div class="field"><label>Região onde vota</label>${voteRegionSelect('regiaoVotoId')}</div>
    <div class="field"><label>Coordenador responsável</label>${coordinatorSelect('coordenadorId')}</div>
    <div class="row3"><div class="field"><label>Grupo</label><input name="grupo" placeholder="Juventude"></div><div class="field"><label>Função</label><input name="funcao" placeholder="voluntario"></div><div class="field"><label>Interesse</label><select name="interesse"><option value="alto">Alto</option><option value="medio">Médio</option><option value="baixo">Baixo</option></select></div></div>
    <div class="row3"><div class="field"><label>Status para contato</label>${contactSelect('contatoStatus')}</div><div class="field"><label>Último contato</label><input name="ultimoContato" type="date"></div><div class="field"><label>Próximo contato</label><input name="proximoContato" type="date"></div></div>
    <div class="field"><label>Descrição sobre o cadastro</label><textarea name="descricao" placeholder="Resumo interno: observações importantes, contexto da região..."></textarea></div>
    <div class="field"><label>Motivo/observação do contato</label><textarea name="motivoContato" placeholder="Ex: respondeu bem, sem retorno, pediu para não receber mensagens..."></textarea></div>
    <label class="perm"><input type="checkbox" name="aceitaWhatsApp" checked><span><b>Autorizou contato</b><small>Use para controlar quem pode ser abordado novamente.</small></span></label><br>
    <button class="btn primary">Salvar</button></form>
    ${peopleFilters()}
    <div class="card supporters-list"><div class="toolbar"><h2>Apoiadores</h2><span class="badge bNeutral">${people.length} de ${totalPeople} cadastro(s)</span></div><div class="tableWrap"><table><thead><tr><th>Nome</th><th>Mora/atua</th><th>Vota em</th><th>Coordenador</th><th>Grupo/Função</th><th>Influência</th><th>Status</th><th>Contato</th><th>Descrição</th></tr></thead><tbody>${people.length?people.map(p=>`<tr class="editableRow" onclick="openDetail('person','${p.id}',db.screen)"><td><b>${esc(p.nome)}</b><br><small>${esc(p.telefone)}</small></td><td>${rname(p.regiaoId)}</td><td>${p.regiaoVotoId?rname(p.regiaoVotoId):'Não informado'}</td><td>${esc(coordName(p.coordenadorId))}</td><td>${esc(p.grupo||'-')}<br><small>${esc(p.funcao||'-')}</small></td><td><span class="badge bInfo">${influenceCount(p.id)} membro(s)</span></td><td>${contactBadge(p)}</td><td><small>Último: ${p.ultimoContato?esc(p.ultimoContato):'não informado'}<br>Próximo: ${p.proximoContato?esc(p.proximoContato):'não definido'}<br>Tentativas sem resposta: ${Number(p.tentativasSemResposta||0)}</small></td><td>${descCell('person',p.id,p.descricao||'')}</td></tr>`).join(''):`<tr><td colspan="9"><div class="empty">Nenhuma pessoa encontrada com os filtros atuais.</div></td></tr>`}</tbody></table></div></div></div>`
}
function population(){
  let members=scopedPopulationMembers();
  let validated=members.filter(m=>m.validacao==='validado').length;
  let pending=members.filter(m=>['pendente','suspeito'].includes(m.validacao)).length;
  return `<div class="grid g3">
    ${metricCard('Total vinculado',members.length,'people')}
    ${metricCard('Validados',validated,'check')}
    ${metricCard('Pendentes/suspeitos',pending,'alert')}
  </div>
  <div class="grid g2" style="margin-top:16px">
    <form class="card" onsubmit="event.preventDefault();addPopulationMember(this)"><h2>Novo registro manual</h2>
      <div class="field"><label>Apoiador que indicou</label>${supporterSelect('apoiadorId')}</div>
      <div class="row"><div class="field"><label>Telefone</label><input name="telefone" required placeholder="(61) 99999-0000"></div><div class="field"><label>Status de conferência</label><select name="validacao"><option value="validado">Validado</option><option value="pendente">Pendente</option><option value="suspeito">Suspeito</option></select></div></div>
      <div class="row"><div class="field"><label>Nome da pessoa</label><input name="nome" required placeholder="Nome e sobrenome"></div><div class="field"><label>E-mail</label><input name="email" type="email" placeholder="Opcional"></div></div>
      <div class="row"><div class="field"><label>Região onde mora</label>${regionSelect('regiaoId')}</div><div class="field"><label>Região onde vota</label>${voteRegionSelect('regiaoVotoId')}</div></div>
      <div class="field"><label>Origem/indicação</label><input name="origem" placeholder="Ex: indicado por reunião, visita, ligação..."></div>
      <div class="field"><label>Observação</label><textarea name="obs" placeholder="Resumo interno para consulta futura..."></textarea></div>
      <button class="btn primary">Cadastrar população</button>
    </form>
    <div class="card"><h2>Organização do registro</h2>
      <div class="list">
        <div class="item"><b>Apoiador vinculado</b><br><small>Mostra quem indicou ou acompanha a pessoa.</small></div>
        <div class="item"><b>Região de moradia e voto</b><br><small>Ajuda a gerar planilhas por território.</small></div>
        <div class="item"><b>Status de conferência</b><br><small>Separa dados validados, pendentes e suspeitos.</small></div>
      </div>
    </div>
  </div>
  <div class="card" style="margin-top:16px"><div class="toolbar"><h2>População vinculada aos apoiadores</h2><span class="badge bNeutral">${members.length} registro(s)</span></div>
    <div class="tableWrap"><table><thead><tr><th>Pessoa</th><th>Apoiador vinculado</th><th>Origem</th><th>Mora/atua</th><th>Vota em</th><th>Status</th><th>Risco</th><th>Motivo</th></tr></thead><tbody>${members.length?members.map(m=>{let p=db.people.find(x=>x.id===m.apoiadorId),ev=db.events.find(e=>e.id===m.eventoOrigemId);return `<tr class="editableRow" onclick="openDetail('member','${m.id}',db.screen)"><td><b>${esc(m.nome)}</b><br><small>${esc(m.telefone)}</small></td><td>${esc(p?.nome||'Apoiador removido')}<br><small>${esc(p?.telefone||'')}</small></td><td>${esc(m.convidadoPor||m.origem||'-')}<br><small>${ev?`Evento: ${esc(ev.titulo)}`:'Lançamento manual'}</small></td><td>${rname(m.regiaoId)}</td><td>${m.regiaoVotoId?rname(m.regiaoVotoId):'Não informado'}</td><td>${memberStatusBadge(m.validacao)}</td><td>${Number(m.risco||0)}</td><td>${esc(m.motivo||'-')}</td></tr>`}).join(''):'<tr><td colspan="8"><div class="empty">Nenhuma pessoa da população vinculada aos apoiadores.</div></td></tr>'}</tbody></table></div>
  </div>`
}
function addPerson(f){
  if(!f.email.value.trim()&&!normalizePhone(f.telefone.value))return toast('Informe e-mail ou telefone para identificar o cadastro.');
  if(phoneExists(f.telefone.value))return toast('Este telefone já está cadastrado em outro cadastro.');
  let person={
    id:id('p'),nome:f.nome.value.trim(),telefone:f.telefone.value.trim(),email:f.email.value.trim(),regiaoId:f.regiaoId.value,regiaoVotoId:f.regiaoVotoId.value,coordenadorId:f.coordenadorId.value,
    grupo:f.grupo.value.trim()||'Todos',funcao:f.funcao.value.trim()||'apoiador',interesse:f.interesse.value,
    aceitaWhatsApp:f.aceitaWhatsApp.checked,podeGerenciarEventos:false,contatoStatus:f.contatoStatus.value,ultimoContato:f.ultimoContato.value,
    proximoContato:f.proximoContato.value,tentativasSemResposta:0,motivoContato:f.motivoContato.value.trim(),descricao:f.descricao.value.trim(),historicoContato:[]
  };
  db.people.push(person);
  save();f.reset();render();toast('Pessoa salva no painel local.');
}
function editPerson(pid){
  let p=db.people.find(x=>x.id===pid); if(!p)return;
  openModal('Editar pessoa',`<form onsubmit="event.preventDefault();savePersonForm(this,'${pid}')">
    <div class="row"><div class="field"><label>Nome</label><input name="nome" value="${esc(p.nome||'')}" required></div><div class="field"><label>Telefone</label><input name="telefone" value="${esc(p.telefone||'')}"></div></div>
    <div class="row"><div class="field"><label>E-mail</label><input name="email" type="email" value="${esc(p.email||'')}"></div><div class="field"><label>Região onde mora/atua</label>${regionSelect('regiaoId',p.regiaoId)}</div></div>
    <div class="field"><label>Região onde vota</label>${voteRegionSelect('regiaoVotoId',p.regiaoVotoId||'')}</div>
    <div class="field"><label>Coordenador responsável</label>${coordinatorSelect('coordenadorId',p.coordenadorId||'')}</div>
    <div class="row3"><div class="field"><label>Grupo</label><input name="grupo" value="${esc(p.grupo||'Todos')}"></div><div class="field"><label>Função</label><input name="funcao" value="${esc(p.funcao||'apoiador')}"></div><div class="field"><label>Interesse</label><select name="interesse"><option value="alto" ${p.interesse==='alto'?'selected':''}>Alto</option><option value="medio" ${p.interesse==='medio'?'selected':''}>Médio</option><option value="baixo" ${p.interesse==='baixo'?'selected':''}>Baixo</option></select></div></div>
    <div class="row3"><div class="field"><label>Status para contato</label>${contactSelect('contatoStatus',p.contatoStatus||'ativo')}</div><div class="field"><label>Último contato</label><input name="ultimoContato" type="date" value="${esc(p.ultimoContato||'')}"></div><div class="field"><label>Próximo contato</label><input name="proximoContato" type="date" value="${esc(p.proximoContato||'')}"></div></div>
    <label class="perm"><input type="checkbox" name="aceitaWhatsApp" ${p.aceitaWhatsApp?'checked':''}><span><b>Autorizou contato</b><small>Use para controlar quem pode ser abordado novamente.</small></span></label>
    <div class="field"><label>Descrição</label><textarea name="descricao">${esc(p.descricao||'')}</textarea></div>
    <div class="field"><label>Motivo/observação do contato</label><textarea name="motivoContato">${esc(p.motivoContato||'')}</textarea></div>
    <label class="perm"><input type="checkbox" name="podeGerenciarEventos" ${p.podeGerenciarEventos?'checked':''}><span><b>Pode ser responsável por eventos</b><small>Use para relacionar compromissos a este cadastro.</small></span></label>
    <div class="modalActions"><button class="btn success" type="button" onclick="closeModal();registerContact('${pid}')">Registrar contato</button><button class="btn warn" type="button" onclick="closeModal();togglePersonStatus('${pid}')">${['inativo','nao_contatar'].includes(p.contatoStatus||'ativo')?'Reativar':'Inativar'}</button><button class="btn danger" type="button" onclick="closeModal();delPerson('${pid}')">Excluir</button><button class="btn light" type="button" onclick="closeModal()">Cancelar</button><button class="btn primary">Salvar</button></div>
  </form>`);
}
function savePersonForm(f,pid){
  let p=db.people.find(x=>x.id===pid); if(!p)return;
  if(!f.nome.value.trim())return toast('Nome é obrigatório.');
  if(!f.email.value.trim()&&!normalizePhone(f.telefone.value))return toast('Informe e-mail ou telefone para manter o cadastro identificável.');
  if(phoneExists(f.telefone.value,'person',pid))return toast('Este telefone já está cadastrado em outro cadastro.');
  Object.assign(p,{nome:f.nome.value.trim(),telefone:f.telefone.value.trim(),email:f.email.value.trim(),regiaoId:f.regiaoId.value,regiaoVotoId:f.regiaoVotoId.value,coordenadorId:f.coordenadorId.value,grupo:f.grupo.value.trim()||'Todos',funcao:f.funcao.value.trim()||'apoiador',interesse:f.interesse.value,aceitaWhatsApp:f.aceitaWhatsApp.checked,podeGerenciarEventos:f.podeGerenciarEventos.checked,contatoStatus:f.contatoStatus.value,ultimoContato:f.ultimoContato.value,proximoContato:f.proximoContato.value,descricao:f.descricao.value.trim(),motivoContato:f.motivoContato.value.trim()});
  save();closeModal();render();toast('Cadastro atualizado.');
}
function registerContact(pid){
  let p=db.people.find(x=>x.id===pid); if(!p)return;
  let resultado=prompt('Resultado do contato: respondeu, sem_resposta, recusou, pediu_retorno', 'respondeu')||'respondeu';
  let obs=prompt('Observação do contato:', '')||'';
  let prox=prompt('Próximo contato (AAAA-MM-DD). Deixe vazio se não houver:', p.proximoContato||'')||'';
  p.ultimoContato=todayISO();
  p.proximoContato=prox;
  if(resultado==='sem_resposta') p.tentativasSemResposta=Number(p.tentativasSemResposta||0)+1; else p.tentativasSemResposta=0;
  if(resultado==='recusou'){p.contatoStatus='nao_contatar';p.aceitaWhatsApp=false;}
  else if(Number(p.tentativasSemResposta||0)>=3 && (p.contatoStatus||'ativo')==='ativo') p.contatoStatus='em_observacao';
  p.motivoContato=obs||p.motivoContato||'';
  p.historicoContato=Array.isArray(p.historicoContato)?p.historicoContato:[];
  p.historicoContato.unshift({data:todayISO(),resultado,obs});
  save();render();toast('Contato registrado.');
}
function togglePersonStatus(pid){
  let p=db.people.find(x=>x.id===pid); if(!p)return;
  if(['inativo','nao_contatar'].includes(p.contatoStatus||'ativo')){
    p.contatoStatus='ativo';
    p.motivoContato=prompt('Motivo da reativação:',p.motivoContato||'')||p.motivoContato||'';
  }else{
    let block=confirm('Deseja marcar como NÃO CONTATAR? Clique em Cancelar para apenas deixar Inativo.');
    p.contatoStatus=block?'nao_contatar':'inativo';
    if(block)p.aceitaWhatsApp=false;
    p.motivoContato=prompt('Motivo:',p.motivoContato||'')||p.motivoContato||'';
  }
  save();render();toast('Status de contato atualizado.');
}
function delPerson(pid){if(confirm('Excluir?')){db.people=db.people.filter(p=>p.id!==pid);save();render()}}
function coordinators(){
  return `<div class="people-list-layout"><form class="card" onsubmit="event.preventDefault();addCoord(this)"><h2>Novo coordenador</h2>
    <div class="row"><div class="field"><label>Nome</label><input name="nome" required></div><div class="field"><label>Telefone</label><input name="telefone"></div></div>
    <div class="row"><div class="field"><label>E-mail</label><input name="email" type="email"></div><div class="field"><label>Região vinculada</label>${regionSelect('regiaoId','',true)}</div></div>
    <div class="field"><label>Função</label><select name="funcao"><option value="coordenador_regional">Coordenador regional</option><option value="coordenador_setorial">Coordenador setorial</option><option value="mobilizador">Mobilizador</option></select></div>
    <div class="field"><label>Descrição do coordenador</label><textarea name="descricao" placeholder="Observação interna sobre atuação, região e responsabilidades..."></textarea></div>
    <button class="btn primary">Salvar</button></form>
    <div class="card people-table-card"><h2>Coordenadores</h2><div class="tableWrap"><table><thead><tr><th>Nome</th><th>Função</th><th>Região</th><th>Lideranças</th><th>Descrição</th></tr></thead><tbody>${db.coordinators.map(c=>`<tr class="editableRow" onclick="openDetail('coordinator','${c.id}',db.screen)"><td><b>${esc(c.nome)}</b><br><small>${esc(c.telefone)}</small></td><td>${esc(c.funcao)}</td><td>${rname(c.regiaoId)}</td><td><span class="badge bInfo">${leadershipCount(c.id)} liderança(s)</span></td><td>${descCell('coordinator',c.id,c.descricao||'')}</td></tr>`).join('')}</tbody></table></div></div></div>`
}
function addCoord(f){
  if(phoneExists(f.telefone.value))return toast('Este telefone já está cadastrado em outro cadastro.');
  let c={id:id('c'),nome:f.nome.value,telefone:f.telefone.value,email:f.email.value.trim().toLowerCase(),funcao:f.funcao.value,regiaoId:f.regiaoId.value,ativo:true,descricao:f.descricao.value.trim()};
  db.coordinators.push(c);attachCoordinatorToRegion(c.id,c.regiaoId);save();f.reset();render();toast('Coordenador salvo no painel local.');
}
function editCoord(cid){
  let c=db.coordinators.find(x=>x.id===cid); if(!c)return;
  openModal('Editar coordenador',`<form onsubmit="event.preventDefault();saveCoordForm(this,'${cid}')">
    <div class="row"><div class="field"><label>Nome</label><input name="nome" value="${esc(c.nome||'')}" required></div><div class="field"><label>Telefone</label><input name="telefone" value="${esc(c.telefone||'')}"></div></div>
    <div class="row"><div class="field"><label>E-mail</label><input name="email" type="email" value="${esc(c.email||'')}"></div><div class="field"><label>Região vinculada</label>${regionSelect('regiaoId',c.regiaoId,true)}</div></div>
    <div class="field"><label>Função</label><select name="funcao"><option value="coordenador_regional" ${c.funcao==='coordenador_regional'?'selected':''}>Coordenador regional</option><option value="coordenador_setorial" ${c.funcao==='coordenador_setorial'?'selected':''}>Coordenador setorial</option><option value="mobilizador" ${c.funcao==='mobilizador'?'selected':''}>Mobilizador</option></select></div>
    <div class="field"><label>Descrição</label><textarea name="descricao">${esc(c.descricao||'')}</textarea></div>
    <div class="modalActions"><button class="btn danger" type="button" onclick="closeModal();delCoord('${cid}')">Excluir</button><button class="btn light" type="button" onclick="closeModal()">Cancelar</button><button class="btn primary">Salvar</button></div>
  </form>`);
}
function saveCoordForm(f,cid){
  let c=db.coordinators.find(x=>x.id===cid); if(!c)return;
  if(!f.nome.value.trim())return toast('Nome é obrigatório.');
  if(phoneExists(f.telefone.value,'coordinator',cid))return toast('Este telefone já está cadastrado em outro cadastro.');
  Object.assign(c,{nome:f.nome.value.trim(),telefone:f.telefone.value.trim(),email:f.email.value.trim(),funcao:f.funcao.value,regiaoId:f.regiaoId.value,descricao:f.descricao.value.trim(),atualizadoEm:new Date().toISOString()});
  attachCoordinatorToRegion(c.id,c.regiaoId);
  save();closeModal();render();toast('Coordenador atualizado.');
}
function delCoord(cid){if(confirm('Excluir coordenador?')){db.coordinators=db.coordinators.filter(c=>c.id!==cid);db.regions.forEach(r=>{r.coordenadorIds=regionCoordinatorIds(r).filter(id=>id!==cid);if(r.coordenadorId===cid)r.coordenadorId=''});db.people.forEach(p=>{if(p.coordenadorId===cid)p.coordenadorId=''});save();render()}}
function events(){
  let visibleEvents=scopedEvents();
  let supporterField=`<div class="field"><label>Contato/apoiador relacionado</label>${eventSupporterSelect('apoiadorId')}</div>`;
  let regionField=`<div class="field"><label>Região</label>${regionSelect('regiaoId')}</div>`;
  let createForm=canCreateEvent()?`<form class="card" onsubmit="event.preventDefault();addEvent(this)"><h2>Novo compromisso/evento</h2>
    <div class="field"><label>Título</label><input name="titulo" required></div>
    <div class="row"><div class="field"><label>Data e hora</label><input name="data" type="datetime-local" required></div><div class="field"><label>Local</label><input name="local"></div></div>
    ${supporterField}
    <div class="row3">${regionField}<div class="field"><label>Grupo</label><input name="grupoAlvo" value="Todos"></div><div class="field"><label>Função</label><input name="funcaoAlvo" value="Todos"></div></div>
    <div class="field"><label>Lembrete interno</label><select name="dias"><option value="1">1 dia antes</option><option value="2">2 dias antes</option><option value="3" selected>3 dias antes</option><option value="7">7 dias antes</option></select></div>
    <div class="field"><label>Observações</label><textarea name="msg" placeholder="Pauta, responsáveis, materiais ou observações do compromisso..."></textarea></div><button class="btn primary">${iconLabel('save','Salvar na agenda')}</button></form>`:`<div class="notice">Sem permissão para criar novos eventos.</div>`;
  return `<div class="events-layout">${createForm}
    <div class="card events-list"><div class="toolbar"><h2>Eventos cadastrados</h2><span class="badge bNeutral">${visibleEvents.length} evento(s)</span></div><div class="tableWrap"><table><thead><tr><th>Evento</th><th>Contato relacionado</th><th>Região</th><th>Público</th><th>Status</th><th>Presenças</th><th>Cadastros</th><th>Lembrete</th></tr></thead><tbody>${visibleEvents.map(e=>{let p=db.people.find(x=>x.id===e.apoiadorId);return `<tr class="editableRow" onclick="openDetail('event','${e.id}',db.screen)"><td><b>${esc(e.titulo)}</b><br><small>${fdate(e.data)} • ${esc(e.local||'')}</small>${e.dataOriginal?`<br><small>Data original: ${fdate(e.dataOriginal)}</small>`:''}${e.motivoStatus?`<br><small>Motivo: ${esc(e.motivoStatus)}</small>`:''}</td><td>${esc(p?.nome||'Agenda geral')}</td><td>${rname(e.regiaoId)}</td><td>${esc(e.grupoAlvo)} / ${esc(e.funcaoAlvo)}</td><td>${eventBadge(e)}</td><td><span class="badge bInfo">${(e.attendance||[]).length}</span></td><td><span class="badge bNeutral">${(db.populationMembers||[]).filter(m=>m.eventoOrigemId===e.id).length}</span></td><td>${e.dias} dia(s)</td></tr>`}).join('')||'<tr><td colspan="8"><div class="empty">Nenhum evento cadastrado na agenda.</div></td></tr>'}</tbody></table></div></div>
    </div>`
}
function addEvent(f){
  let apoiadorId=f.apoiadorId?.value||'';
  let supporter=apoiadorId?db.people.find(p=>p.id===apoiadorId):null;
  if(apoiadorId&&!canManageEvent({apoiadorId}))return toast('Sem permissão para criar evento para este apoiador.');
  let regionId=supporter?.regiaoId||f.regiaoId.value;
  let e={id:id('e'),titulo:f.titulo.value.trim(),data:f.data.value,local:f.local.value.trim(),regiaoId:regionId,apoiadorId,criadoPorUserId:user()?.id||'',grupoAlvo:f.grupoAlvo.value.trim()||'Todos',funcaoAlvo:f.funcaoAlvo.value.trim()||'Todos',dias:Number(f.dias.value),msg:f.msg.value.trim(),status:'programado',dataOriginal:'',motivoStatus:'',apoiadorPodeEditar:false,atualizadoEm:new Date().toISOString(),historicoStatus:[],attendance:[]};
  db.events.push(e);
  db.automations.push({id:id('a'),eventoId:e.id,regiaoId:e.regiaoId,grupoAlvo:e.grupoAlvo,funcaoAlvo:e.funcaoAlvo,dias:e.dias,ativo:true,previa:preview({regiaoId:e.regiaoId,grupoAlvo:e.grupoAlvo,funcaoAlvo:e.funcaoAlvo})});
  save();f.reset();render();toast('Evento salvo na agenda local.');
}
function editEvent(eid){
  let e=db.events.find(x=>x.id===eid); if(!e)return;
  if(!canManageEvent(e))return toast('Sem permissão para gerenciar este evento.');
  let regionEditor=`<div class="field"><label>Região</label>${regionSelect('regiaoId',e.regiaoId)}</div>`;
  let supporterEditor=`<div class="field"><label>Contato/apoiador relacionado</label>${eventSupporterSelect('apoiadorId',e.apoiadorId||'')}</div>`;
  openModal('Editar evento',`<form onsubmit="event.preventDefault();saveEventForm(this,'${eid}')">
    <div class="field"><label>Título</label><input name="titulo" value="${esc(e.titulo||'')}" required></div>
    <div class="row"><div class="field"><label>Data e hora</label><input name="data" type="datetime-local" value="${esc(e.data||'')}" required></div><div class="field"><label>Local</label><input name="local" value="${esc(e.local||'')}"></div></div>
    ${supporterEditor}
    <div class="row3">${regionEditor}<div class="field"><label>Grupo</label><input name="grupoAlvo" value="${esc(e.grupoAlvo||'Todos')}"></div><div class="field"><label>Função</label><input name="funcaoAlvo" value="${esc(e.funcaoAlvo||'Todos')}"></div></div>
    <div class="row"><div class="field"><label>Dias antes para notificar</label><select name="dias"><option value="1" ${Number(e.dias)===1?'selected':''}>1 dia</option><option value="2" ${Number(e.dias)===2?'selected':''}>2 dias</option><option value="3" ${Number(e.dias)===3?'selected':''}>3 dias</option><option value="7" ${Number(e.dias)===7?'selected':''}>7 dias</option></select></div><div class="field"><label>Status</label><select name="status"><option value="programado" ${e.status==='programado'?'selected':''}>Programado</option><option value="adiado" ${e.status==='adiado'?'selected':''}>Adiado</option><option value="cancelado" ${e.status==='cancelado'?'selected':''}>Cancelado</option><option value="realizado" ${e.status==='realizado'?'selected':''}>Realizado</option></select></div></div>
    <div class="field"><label>Observações do evento</label><textarea name="msg">${esc(e.msg||'')}</textarea></div>
    <div class="field"><label>Motivo/observação de status</label><textarea name="motivoStatus">${esc(e.motivoStatus||'')}</textarea></div>
    <div class="card" style="box-shadow:none"><div class="toolbar"><h2>Presenças</h2><span class="badge bInfo">${(e.attendance||[]).length}</span></div><div class="tableWrap"><table><thead><tr><th>Nome</th><th>Tipo</th><th>Horário</th></tr></thead><tbody>${(e.attendance||[]).map(a=>`<tr><td>${esc(a.nome)}</td><td>${esc(a.tipo)}</td><td>${fdate(a.checkedAt)}</td></tr>`).join('')||'<tr><td colspan="3"><div class="empty">Nenhuma presença marcada.</div></td></tr>'}</tbody></table></div></div>
    <div class="modalActions"><button class="btn warn" type="button" onclick="closeModal();postponeEvent('${eid}')">Adiar</button><button class="btn danger" type="button" onclick="closeModal();cancelEvent('${eid}')">Cancelar evento</button><button class="btn success" type="button" onclick="closeModal();reactivateEvent('${eid}')">Reativar</button><button class="btn danger" type="button" onclick="closeModal();delEvent('${eid}')">Excluir</button><button class="btn light" type="button" onclick="closeModal()">Voltar</button><button class="btn primary">Salvar</button></div>
  </form>`);
}
function saveEventForm(f,eid){
  let e=db.events.find(x=>x.id===eid); if(!e)return;
  if(!canManageEvent(e))return toast('Sem permissão para gerenciar este evento.');
  if(!f.titulo.value.trim())return toast('Título é obrigatório.');
  let apoiadorId=f.apoiadorId?.value||'';
  let supporter=apoiadorId?db.people.find(p=>p.id===apoiadorId):null;
  Object.assign(e,{titulo:f.titulo.value.trim(),data:f.data.value,local:f.local.value.trim(),regiaoId:supporter?.regiaoId||f.regiaoId.value,apoiadorId,grupoAlvo:f.grupoAlvo.value.trim()||'Todos',funcaoAlvo:f.funcaoAlvo.value.trim()||'Todos',dias:Number(f.dias.value),status:f.status.value,msg:f.msg.value.trim(),motivoStatus:f.motivoStatus.value.trim(),apoiadorPodeEditar:false,atualizadoEm:new Date().toISOString()});
  updateEventAutomation(e,true);
  save();closeModal();render();toast('Evento atualizado.');
}
function postponeEvent(eid){
  let e=db.events.find(x=>x.id===eid); if(!e)return;
  if(!canManageEvent(e))return toast('Sem permissão para gerenciar este evento.');
  let novaData=prompt('Nova data e hora no formato AAAA-MM-DDTHH:MM:',e.data||''); if(!novaData)return;
  let motivo=prompt('Motivo do adiamento:',e.motivoStatus||'')||'Adiado sem motivo informado';
  if(!e.dataOriginal)e.dataOriginal=e.data;
  e.data=novaData;e.status='adiado';e.motivoStatus=motivo;e.atualizadoEm=new Date().toISOString();
  e.historicoStatus=Array.isArray(e.historicoStatus)?e.historicoStatus:[];
  e.historicoStatus.unshift({data:todayISO(),acao:'adiado',motivo,novaData});
  updateEventAutomation(e,true);
  save();render();toast('Evento adiado e automação atualizada.');
}
function cancelEvent(eid){
  let e=db.events.find(x=>x.id===eid); if(!e)return;
  if(!canManageEvent(e))return toast('Sem permissão para gerenciar este evento.');
  let motivo=prompt('Motivo do cancelamento:',e.motivoStatus||'')||'Cancelado sem motivo informado';
  e.status='cancelado';e.motivoStatus=motivo;e.atualizadoEm=new Date().toISOString();
  e.historicoStatus=Array.isArray(e.historicoStatus)?e.historicoStatus:[];
  e.historicoStatus.unshift({data:todayISO(),acao:'cancelado',motivo});
  db.automations.forEach(a=>{if(a.eventoId===eid){a.ativo=false;a.previa='Evento cancelado. Automação pausada.'}});
  save();render();toast('Evento cancelado e automação pausada.');
}
function reactivateEvent(eid){
  let e=db.events.find(x=>x.id===eid); if(!e)return;
  if(!canManageEvent(e))return toast('Sem permissão para gerenciar este evento.');
  let data=prompt('Data e hora do evento reativado (AAAA-MM-DDTHH:MM):',e.data||''); if(data)e.data=data;
  let motivo=prompt('Observação da reativação:', '')||'';
  e.status='programado';e.motivoStatus=motivo;e.atualizadoEm=new Date().toISOString();
  e.historicoStatus=Array.isArray(e.historicoStatus)?e.historicoStatus:[];
  e.historicoStatus.unshift({data:todayISO(),acao:'reativado',motivo});
  updateEventAutomation(e,true);
  save();render();toast('Evento reativado.');
}
function updateEventAutomation(e,forceActive=false){
  db.automations.forEach(a=>{
    if(a.eventoId===e.id){
      a.regiaoId=e.regiaoId;a.grupoAlvo=e.grupoAlvo;a.funcaoAlvo=e.funcaoAlvo;a.dias=e.dias;
      if(forceActive && e.status!=='cancelado')a.ativo=true;
      if(e.status==='cancelado')a.ativo=false;
      a.previa=e.status==='cancelado'?'Evento cancelado. Automação pausada.':preview(a);
    }
  });
}
function delEvent(eid){
  let event=db.events.find(e=>e.id===eid); if(!event)return;
  if(!canManageEvent(event))return toast('Sem permissão para gerenciar este evento.');
  if(confirm('Excluir evento?')){db.events=db.events.filter(e=>e.id!==eid);db.automations=db.automations.filter(a=>a.eventoId!==eid);save();render()}
}
function preview(a){
  let supporters=db.people.filter(p=>isContactable(p)&&p.regiaoId===a.regiaoId&&(a.grupoAlvo==='Todos'||norm(p.grupo)===norm(a.grupoAlvo))&&(a.funcaoAlvo==='Todos'||norm(p.funcao)===norm(a.funcaoAlvo))).length;
  let members=(db.populationMembers||[]).filter(m=>m.validacao==='validado'&&m.regiaoId===a.regiaoId).length;
  return (supporters+members)+' destinatário(s) estimados: '+supporters+' apoiador(es) + '+members+' membro(s) validados.';
}
function agendaPlanilhas(){
  let items=agendaItems();
  let people=scopedPeople();
  let events=scopedEvents();
  let members=scopedPopulationMembers();
  let pendingMembers=members.filter(m=>['pendente','suspeito'].includes(m.validacao)).length;
  let withoutReturn=people.filter(p=>['ativo','em_observacao'].includes(p.contatoStatus||'ativo')&&!p.proximoContato);
  return `<div class="grid g4">
    ${metricCard('Itens na agenda',items.length,'chart')}
    ${metricCard('Próximos contatos',people.filter(p=>p.proximoContato).length,'phone')}
    ${metricCard('Eventos cadastrados',events.length,'events')}
    ${metricCard('Pendentes/suspeitos',pendingMembers,'alert')}
  </div>
  <div class="plannerActions">
    ${actionButton('primary','download','Exportar agenda',`onclick="exportAgendaCsv()"`)}
    ${actionButton('light','download','Exportar pessoas',`onclick="exportPeopleCsv()"`)}
    ${actionButton('light','download','Exportar população',`onclick="exportPopulationCsv()"`)}
    ${actionButton('light','download','Exportar eventos',`onclick="exportEventsCsv()"`)}
  </div>
  <div class="grid g2" style="margin-top:16px">
    <section class="card agendaWide">
      <div class="toolbar"><h2>Agenda geral</h2><span class="badge bNeutral">${items.length} item(ns)</span></div>
      ${agendaTable(items,'Nenhum contato ou evento com data marcada.')}
    </section>
    <section class="card">
      <div class="toolbar"><h2>Contatos sem retorno marcado</h2><span class="badge bNeutral">${withoutReturn.length}</span></div>
      <div class="tableWrap"><table><thead><tr><th>Nome</th><th>Região</th><th>Status</th><th>Observação</th></tr></thead><tbody>${withoutReturn.length?withoutReturn.map(p=>`<tr class="editableRow" onclick="openDetail('person','${p.id}',db.screen)"><td><b>${esc(p.nome)}</b><br><small>${esc(p.telefone||'-')}</small></td><td>${rname(p.regiaoId)}</td><td>${contactBadge(p)}</td><td>${esc(p.motivoContato||p.descricao||'-')}</td></tr>`).join(''):'<tr><td colspan="4"><div class="empty">Todos os contatos ativos têm retorno definido.</div></td></tr>'}</tbody></table></div>
    </section>
    <section class="card">
      <h2>Planilhas disponíveis</h2>
      <div class="list">
        <button class="item detailLink" type="button" onclick="exportPeopleCsv()"><b>Pessoas cadastradas</b><br><small>Nome, telefone, região, coordenador, grupo, status e datas de contato.</small></button>
        <button class="item detailLink" type="button" onclick="exportPopulationCsv()"><b>População vinculada</b><br><small>Pessoa, apoiador, região de voto, status de conferência e observações.</small></button>
        <button class="item detailLink" type="button" onclick="exportEventsCsv()"><b>Eventos da agenda</b><br><small>Título, data, local, região, contato relacionado e status.</small></button>
      </div>
    </section>
  </div>`
}
function simAuto(){db.automations.forEach(a=>{let e=db.events.find(x=>x.id===a.eventoId);a.previa=e?.status==='cancelado'?'Evento cancelado. Automação pausada.':preview(a)});save();render();toast('Prévia atualizada.')}
function addPopulationMember(f){
  let apoiador=scopedPeople().find(p=>p.id===f.apoiadorId.value);
  if(!apoiador)return toast('Selecione um apoiador válido.');
  let phone=normalizePhone(f.telefone.value);
  if(phone.length<10)return toast('Informe um telefone válido.');
  if(phoneExists(f.telefone.value))return toast('Este telefone já está cadastrado em outro cadastro.');
  let check=memberRisk(f.nome.value,f.telefone.value,apoiador.id);
  let validacao=f.validacao?.value||'validado';
  if(check.risk>=3 && validacao==='validado')validacao='suspeito';
  let obs=f.obs?.value.trim()||'';
  let origem=f.origem?.value.trim()||'';
  let motivo=check.reasons.length?check.reasons.join(', '):(obs||'Cadastro manual do administrador.');
  db.populationMembers=db.populationMembers||[];
  let member={id:id('m'),apoiadorId:apoiador.id,nome:f.nome.value.trim(),telefone:f.telefone.value.trim(),email:f.email?.value.trim().toLowerCase()||'',regiaoId:f.regiaoId?.value||apoiador.regiaoId,regiaoVotoId:f.regiaoVotoId?.value||'',origem:'manual',eventoOrigemId:'',convidadoPor:origem||`Apoiador: ${apoiador.nome}`,whatsappConfirmado:false,validacao,risco:check.risk,motivo,criadoEm:todayISO()};
  db.populationMembers.push(member);
  save();f.reset();render();toast(validacao==='suspeito'?'Cadastro salvo como suspeito para conferência.':'Cadastro manual salvo.');
}
function editPopulationMember(mid){
  let m=(db.populationMembers||[]).find(x=>x.id===mid); if(!m)return;
  if(!scopedPopulationMembers().some(x=>x.id===mid))return toast('Você só pode acessar população vinculada aos seus apoiadores.');
  let p=db.people.find(x=>x.id===m.apoiadorId);
  openModal('Validar cadastro da população',`<form onsubmit="event.preventDefault();savePopulationMember(this,'${mid}')">
    <div class="row"><div class="field"><label>Nome</label><input name="nome" value="${esc(m.nome)}" required></div><div class="field"><label>Telefone</label><input name="telefone" value="${esc(m.telefone)}" required></div></div>
    <div class="field"><label>E-mail</label><input name="email" type="email" value="${esc(m.email||'')}"></div>
    <div class="field"><label>Apoiador vinculado</label>${supporterSelect('apoiadorId',m.apoiadorId)}</div>
    <div class="row"><div class="field"><label>Região onde mora</label>${regionSelect('regiaoId',m.regiaoId||'')}</div><div class="field"><label>Região onde vota</label>${voteRegionSelect('regiaoVotoId',m.regiaoVotoId||'')}</div></div>
    <div class="row"><div class="field"><label>Status de validação</label><select name="validacao"><option value="pendente" ${m.validacao==='pendente'?'selected':''}>Pendente</option><option value="validado" ${m.validacao==='validado'?'selected':''}>Validado</option><option value="suspeito" ${m.validacao==='suspeito'?'selected':''}>Suspeito</option><option value="rejeitado" ${m.validacao==='rejeitado'?'selected':''}>Rejeitado</option></select></div><div class="field"><label>Risco calculado</label><input value="${Number(m.risco||0)}" disabled></div></div>
    <div class="field"><label>Motivo/observação</label><textarea name="motivo">${esc(m.motivo||'')}</textarea></div>
    <div class="notice">Só membros com status Validado entram na contagem de influência do apoiador ${esc(p?.nome||'selecionado')}.</div>
    <div class="modalActions"><button class="btn success" type="button" onclick="quickValidateMember('${mid}','validado')">Validar</button><button class="btn warn" type="button" onclick="quickValidateMember('${mid}','suspeito')">Marcar suspeito</button><button class="btn danger" type="button" onclick="quickValidateMember('${mid}','rejeitado')">Rejeitar</button><button class="btn danger" type="button" onclick="deletePopulationMember('${mid}')">Excluir</button><button class="btn light" type="button" onclick="closeModal()">Voltar</button><button class="btn primary">Salvar</button></div>
  </form>`);
}
function savePopulationMember(f,mid){
  let m=(db.populationMembers||[]).find(x=>x.id===mid); if(!m)return;
  if(!scopedPopulationMembers().some(x=>x.id===mid))return toast('Você só pode editar população vinculada aos seus apoiadores.');
  let apoiador=scopedPeople().find(p=>p.id===f.apoiadorId.value);
  if(!apoiador)return toast('Apoiador inválido.');
  let check=memberRisk(f.nome.value,f.telefone.value,apoiador.id,mid);
  if(phoneExists(f.telefone.value,'member',mid))return toast('Este telefone já está cadastrado em outro cadastro.');
  Object.assign(m,{nome:f.nome.value.trim(),telefone:f.telefone.value.trim(),email:f.email.value.trim().toLowerCase(),apoiadorId:apoiador.id,regiaoId:f.regiaoId?.value||apoiador.regiaoId,regiaoVotoId:f.regiaoVotoId?.value||'',validacao:f.validacao.value,risco:check.risk,motivo:f.motivo.value.trim()||check.reasons.join(', ')});
  if(check.risk>=3 && m.validacao==='validado')m.validacao='suspeito';
  save();closeModal();render();toast('Membro atualizado.');
}
function quickValidateMember(mid,status){
  let m=(db.populationMembers||[]).find(x=>x.id===mid); if(!m)return;
  if(!scopedPopulationMembers().some(x=>x.id===mid))return toast('Você só pode validar população vinculada aos seus apoiadores.');
  if(status==='validado' && Number(m.risco||0)>=3)return toast('Cadastro com risco alto não pode ser validado sem correção.');
  m.validacao=status;
  m.motivo=status==='validado'?'Validação manual confirmada.':m.motivo;
  save();closeModal();render();toast('Status atualizado.');
}
function deletePopulationMember(mid){
  if(!scopedPopulationMembers().some(x=>x.id===mid))return toast('Você só pode excluir população vinculada aos seus apoiadores.');
  if(confirm('Excluir pessoa da população vinculada?')){db.populationMembers=(db.populationMembers||[]).filter(m=>m.id!==mid);save();closeModal();render()}
}
function editAuto(aid){
  let a=db.automations.find(x=>x.id===aid); if(!a)return;
  let e=db.events.find(x=>x.id===a.eventoId);
  openModal('Editar automação',`<div class="grid">
    <div class="item"><b>${esc(e?.titulo||'Evento removido')}</b><br><small>${esc(a.previa||preview(a))}</small></div>
    <div class="row3"><div class="field"><label>Região</label><input value="${esc(rname(a.regiaoId))}" disabled></div><div class="field"><label>Grupo</label><input value="${esc(a.grupoAlvo)}" disabled></div><div class="field"><label>Função</label><input value="${esc(a.funcaoAlvo)}" disabled></div></div>
    <div class="modalActions"><button class="btn warn" type="button" onclick="closeModal();toggleAuto('${aid}')">${a.ativo?'Pausar':'Ativar'}</button><button class="btn light" type="button" onclick="closeModal()">Voltar</button></div>
  </div>`);
}
function toggleAuto(aid){let a=db.automations.find(x=>x.id===aid);if(a){let e=db.events.find(x=>x.id===a.eventoId);if(!canManageEvent(e))return toast('Sem permissão para gerenciar este evento.');if(e?.status==='cancelado')return toast('Não é possível ativar automação de evento cancelado.');a.ativo=!a.ativo;save();render()}}

function localData(){
  let json=JSON.stringify(db);
  let size=(new Blob([json])).size;
  let tables=[
    ['Regiões',db.regions.length],
    ['Coordenadores',db.coordinators.length],
    ['Apoiadores e lideranças',db.people.length],
    ['População',db.populationMembers?.length||0],
    ['Eventos',db.events.length],
    ['Lembretes internos',db.automations.length]
  ];
  return `<div class="grid g3">
    ${metricCard('Registros principais',tables.reduce((s,x)=>s+x[1],0),'database')}
    ${metricCard('Tamanho do backup',`${n(size)} B`,'download')}
    ${metricCard('Status',`<span class="metricName">${esc(localDbMessage)}</span>`,'check')}
  </div>
  <div class="grid g2" style="margin-top:16px">
    <section class="card">
      <h2>Backup e importação</h2>
      <div class="actions" style="margin-top:14px">
        <button class="btn primary" type="button" onclick="exportData()">${iconLabel('download','Baixar backup JSON')}</button>
        <label class="btn light" for="backupFile">${iconLabel('upload','Importar backup')}</label>
        <input class="fileInput" id="backupFile" type="file" accept="application/json,.json" onchange="importDataFile(this)">
      </div>
    </section>
    <section class="card">
      <div class="toolbar"><h2>Planilhas</h2><span class="badge bNeutral">CSV</span></div>
      <div class="actions">
        <button class="btn light" type="button" onclick="exportAgendaCsv()">${iconLabel('download','Agenda')}</button>
        <button class="btn light" type="button" onclick="exportPeopleCsv()">${iconLabel('download','Pessoas')}</button>
        <button class="btn light" type="button" onclick="exportPopulationCsv()">${iconLabel('download','População')}</button>
        <button class="btn light" type="button" onclick="exportEventsCsv()">${iconLabel('download','Eventos')}</button>
      </div>
    </section>
  </div>
  <section class="card" style="margin-top:16px">
    <div class="toolbar"><h2>Resumo das tabelas</h2><span class="badge bNeutral">${tables.length} áreas</span></div>
    <div class="tableWrap"><table><thead><tr><th>Área</th><th>Quantidade</th></tr></thead><tbody>${tables.map(row=>`<tr><td>${esc(row[0])}</td><td><b>${n(row[1])}</b></td></tr>`).join('')}</tbody></table></div>
  </section>`
}
function importDataFile(input){
  // A importacao valida o formato minimo antes de trocar os dados locais.
  let file=input.files?.[0];
  if(!file)return;
  let reader=new FileReader();
  reader.onload=async()=>{
    try{
      let imported=JSON.parse(reader.result);
      if(!imported||!Array.isArray(imported.regions)||!Array.isArray(imported.people)||!Array.isArray(imported.events)){
        throw new Error('Formato de backup invalido.');
      }
      db=normalizeData(imported);
      prepareLocalAdminStore(false);
      await save();
      render();
      toast('Backup importado com sucesso.');
    }catch(e){
      toast('Não foi possível importar este backup.');
    }finally{
      input.value='';
    }
  };
  reader.readAsText(file);
}
async function resetLocalData(){
  toast('Restauração desativada por segurança.');
}
function exportData(){let blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='backup-crm-brasilia-admin-local.json';a.click();URL.revokeObjectURL(url)}
function installKonamiCode(){
  const sequence=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let position=0;
  window.addEventListener('keydown',event=>{
    const key=event.key.length===1?event.key.toLowerCase():event.key;
    position=key===sequence[position]?position+1:(key===sequence[0]?1:0);
    if(position===sequence.length){
      position=0;
      const opened=window.open(KONAMI_URL,'_blank','noopener');
      if(!opened)window.location.href=KONAMI_URL;
    }
  });
}
installKonamiCode();
render();


