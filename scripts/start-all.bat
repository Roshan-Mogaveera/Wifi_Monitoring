@echo off
setlocal

echo =====================================================================
echo  WiFiSense AI - Starting All Services
echo =====================================================================

start "WiFiSense Agent (8765)" cmd /k "cd /d "%~dp0..\agent" && python -m uvicorn app.main:app --host 127.0.0.1 --port 8765"
ping 127.0.0.1 -n 3 >nul

start "WiFiSense Backend (8000)" cmd /k "cd /d "%~dp0..\backend" && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"
ping 127.0.0.1 -n 3 >nul

start "WiFiSense Frontend (5173)" cmd /k "cd /d "%~dp0..\frontend" && npm run dev"

echo =====================================================================
echo  All three services are launched in their own command prompt windows!
echo  - Frontend: http://localhost:5173  (or http://127.0.0.1:5173)
echo  - Backend:  http://127.0.0.1:8000
echo  - Agent:    http://127.0.0.1:8765
echo =====================================================================
