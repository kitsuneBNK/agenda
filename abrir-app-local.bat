@echo off
REM Required Notice: Copyright (c) 2026 Caio Victor Rodrigues dos Santos. Uso nao comercial. Veja LICENCA.md e NOTICE.md.
cd /d "%~dp0"
start "CRM Brasilia - Servidor Local" powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0iniciar-servidor-local.ps1" -Port 5500
timeout /t 2 >nul
start "" "http://localhost:5500/teste.html"
