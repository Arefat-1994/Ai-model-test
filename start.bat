@echo off
REM ═══════════════════════════════════════════════════════════
REM  Property Price Predictor — Start Both Servers
REM ═══════════════════════════════════════════════════════════
echo.
echo  ====================================
echo   Dire Dawa Property Price Predictor
echo  ====================================
echo.

echo [1/2] Starting Backend (port 5000)...
cd /d "%~dp0backend"
start "Backend" cmd /k "node server.js"

echo [2/2] Starting Frontend (port 3000)...
cd /d "%~dp0frontend"
start "Frontend" cmd /k "npm run dev"

echo.
echo  Both servers are starting!
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:3000
echo.
pause
