@echo off
cd /d "%~dp0"
where node >nul 2>nul && (node server.js) || (echo Node.js not found. Trying Python... && start http://localhost:5173 && py -m http.server 5173)
