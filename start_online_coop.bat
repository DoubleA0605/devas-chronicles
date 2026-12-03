@echo off
chcp 65001 >nul
cd /d "%~dp0"

set "CFD=cloudflared"
if exist "C:\Program Files (x86)\cloudflared\cloudflared.exe" set "CFD=C:\Program Files (x86)\cloudflared\cloudflared.exe"
if exist "C:\Program Files\cloudflared\cloudflared.exe" set "CFD=C:\Program Files\cloudflared\cloudflared.exe"

echo [1/3] 打包最新遊戲模組...
node build.mjs

echo [2/3] 在新視窗啟動本機 Devas 五人連線伺服器 (Port 3000)...
start "Devas Game Server" cmd /k "cd /d "%~dp0" && node server.mjs"
timeout /t 2 /nobreak >nul

echo [3/3] 正在啟動 Cloudflare Tunnel 產生跨網公開連線網址...
echo 請複製下方出現的 https://xxxx-xxxx.trycloudflare.com 網址傳給朋友即可！
echo ========================================================================
"%CFD%" tunnel --url http://localhost:3000
pause
