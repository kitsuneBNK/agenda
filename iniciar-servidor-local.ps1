# Required Notice: Copyright (c) 2026 Caio Victor Rodrigues dos Santos. Uso nao comercial. Veja LICENCA.md e NOTICE.md.
param(
  [int]$Port = 5500
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Prefix = "http://localhost:$Port/"
$DatabasePath = Join-Path $Root "banco-local.json"
$Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)

function Get-ContentType([string]$Path) {
  switch ([System.IO.Path]::GetExtension($Path).ToLowerInvariant()) {
    ".html" { "text/html; charset=utf-8"; break }
    ".css" { "text/css; charset=utf-8"; break }
    ".js" { "application/javascript; charset=utf-8"; break }
    ".json" { "application/json; charset=utf-8"; break }
    default { "application/octet-stream" }
  }
}

function Write-Response($Stream, [int]$StatusCode, [string]$StatusText, [string]$ContentType, [byte[]]$Body) {
  $Header = "HTTP/1.1 $StatusCode $StatusText`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`n`r`n"
  $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
  $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
  $Stream.Write($Body, 0, $Body.Length)
}

function Write-TextResponse($Stream, [int]$StatusCode, [string]$StatusText, [string]$Text) {
  $Body = [System.Text.Encoding]::UTF8.GetBytes($Text)
  Write-Response $Stream $StatusCode $StatusText "text/plain; charset=utf-8" $Body
}

function Write-JsonResponse($Stream, [int]$StatusCode, [string]$StatusText, [string]$Json) {
  $Body = [System.Text.Encoding]::UTF8.GetBytes($Json)
  Write-Response $Stream $StatusCode $StatusText "application/json; charset=utf-8" $Body
}

function Get-HeaderEndIndex([byte[]]$Bytes) {
  for ($i = 0; $i -le $Bytes.Length - 4; $i++) {
    if ($Bytes[$i] -eq 13 -and $Bytes[$i + 1] -eq 10 -and $Bytes[$i + 2] -eq 13 -and $Bytes[$i + 3] -eq 10) {
      return $i
    }
  }
  return -1
}

function Read-HttpRequest($Stream) {
  $Buffer = New-Object byte[] 8192
  $Memory = [System.IO.MemoryStream]::new()
  $HeaderEnd = -1

  while ($HeaderEnd -lt 0) {
    $Read = $Stream.Read($Buffer, 0, $Buffer.Length)
    if ($Read -le 0) {
      return $null
    }
    $Memory.Write($Buffer, 0, $Read)
    $HeaderEnd = Get-HeaderEndIndex $Memory.ToArray()
  }

  $AllBytes = $Memory.ToArray()
  $HeaderText = [System.Text.Encoding]::ASCII.GetString($AllBytes, 0, $HeaderEnd)
  $HeaderLines = $HeaderText -split "`r`n"
  $RequestLine = $HeaderLines[0]
  $Headers = @{}

  foreach ($Line in $HeaderLines | Select-Object -Skip 1) {
    $Colon = $Line.IndexOf(":")
    if ($Colon -gt 0) {
      $Name = $Line.Substring(0, $Colon).Trim().ToLowerInvariant()
      $Value = $Line.Substring($Colon + 1).Trim()
      $Headers[$Name] = $Value
    }
  }

  $ContentLength = 0
  if ($Headers.ContainsKey("content-length")) {
    [int]::TryParse($Headers["content-length"], [ref]$ContentLength) | Out-Null
  }

  $BodyStart = $HeaderEnd + 4
  $BodyMemory = [System.IO.MemoryStream]::new()
  if ($AllBytes.Length -gt $BodyStart) {
    $AlreadyRead = [Math]::Min($ContentLength, $AllBytes.Length - $BodyStart)
    $BodyMemory.Write($AllBytes, $BodyStart, $AlreadyRead)
  }

  while ($BodyMemory.Length -lt $ContentLength) {
    $Remaining = $ContentLength - [int]$BodyMemory.Length
    $Read = $Stream.Read($Buffer, 0, [Math]::Min($Buffer.Length, $Remaining))
    if ($Read -le 0) {
      break
    }
    $BodyMemory.Write($Buffer, 0, $Read)
  }

  $Body = [System.Text.Encoding]::UTF8.GetString($BodyMemory.ToArray())
  return [pscustomobject]@{
    RequestLine = $RequestLine
    Headers = $Headers
    Body = $Body
  }
}

try {
  $Listener.Start()
  Write-Host "Servidor local iniciado em $Prefix"
  Write-Host "Abra $($Prefix)teste.html"
  Write-Host "Pressione Ctrl+C para parar."

  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Request = Read-HttpRequest $Stream
      if ($null -eq $Request -or [string]::IsNullOrWhiteSpace($Request.RequestLine)) {
        $Client.Close()
        continue
      }

      $Parts = $Request.RequestLine.Split(" ")
      $Method = if ($Parts.Length -ge 1) { $Parts[0].ToUpperInvariant() } else { "GET" }
      $UrlPath = if ($Parts.Length -ge 2) { $Parts[1].Split("?")[0] } else { "/" }

      if ($UrlPath -eq "/api/db" -and $Method -eq "GET") {
        if (Test-Path -LiteralPath $DatabasePath -PathType Leaf) {
          $Json = Get-Content -Raw -LiteralPath $DatabasePath -Encoding UTF8
        }
        else {
          $Json = "{}"
        }
        Write-JsonResponse $Stream 200 "OK" $Json
        continue
      }

      if ($UrlPath -eq "/api/db" -and $Method -eq "POST") {
        try {
          $null = $Request.Body | ConvertFrom-Json
          Set-Content -LiteralPath $DatabasePath -Value $Request.Body -Encoding UTF8
          Write-JsonResponse $Stream 200 "OK" '{"ok":true}'
        }
        catch {
          Write-JsonResponse $Stream 400 "Bad Request" '{"ok":false,"error":"json_invalido"}'
        }
        continue
      }

      $RelativePath = [Uri]::UnescapeDataString($UrlPath.TrimStart("/"))
      if ([string]::IsNullOrWhiteSpace($RelativePath)) {
        $RelativePath = "teste.html"
      }

      $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $RelativePath))
      if (-not $FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase)) {
        Write-TextResponse $Stream 403 "Forbidden" "Acesso negado."
        continue
      }

      if (-not (Test-Path -LiteralPath $FullPath -PathType Leaf)) {
        Write-TextResponse $Stream 404 "Not Found" "Arquivo nao encontrado."
        continue
      }

      $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
      Write-Response $Stream 200 "OK" (Get-ContentType $FullPath) $Bytes
    }
    catch {
      if ($Stream) {
        Write-TextResponse $Stream 500 "Internal Server Error" "Erro interno do servidor local."
      }
    }
    finally {
      $Client.Close()
    }
  }
}
finally {
  $Listener.Stop()
}
