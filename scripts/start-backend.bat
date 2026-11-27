@echo off
setlocal
cd /d "%~dp0..\backend"

echo =====================================================================
echo  WiFiSense AI - Starting Backend API Service
echo =====================================================================

if not exist ".venv" (
    echo [WiFiSense] Creating backend virtual environment in backend\.venv...
    python -m venv .venv
    if errorlevel 1 (
        echo [ERROR] Failed to create virtual environment. Verify Python 3.11+ is installed.
        pause
        exit /b 1
    )
)

call .venv\Scripts\activate.bat

echo [WiFiSense] Verifying and installing requirements...
python -m pip install -r requirements.txt
if errorlevel 1 (
    echo [ERROR] Dependency installation failed.
    pause
    exit /b 1
)

echo [WiFiSense] Binding Backend to 127.0.0.1:8000 with auto-reload...
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
