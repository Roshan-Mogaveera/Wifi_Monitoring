@echo off
setlocal
cd /d "%~dp0..\frontend"

echo =====================================================================
echo  WiFiSense AI - Starting Frontend Dashboard
echo =====================================================================

if not exist "node_modules" (
    echo [WiFiSense] Installing node dependencies via npm install...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed. Verify Node 20+ and npm are installed.
        pause
        exit /b 1
    )
)

echo [WiFiSense] Launching Vite development server...
call npm run dev
