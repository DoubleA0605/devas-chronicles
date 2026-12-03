@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [1/2] 正在打包模組化程式碼 (build.mjs)...
node build.mjs
echo [2/2] 正在啟動 Devas Web 五人連線伺服器 (http://localhost:3000)...
start "" "http://localhost:3000"
node server.mjs
pause
