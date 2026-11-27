import subprocess
import sys
import time
import os

print("=================================================================")
print(" WiFiSense AI - Unified Process Orchestrator")
print("=================================================================")

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AGENT_DIR = os.path.join(BASE_DIR, "agent")
BACKEND_DIR = os.path.join(BASE_DIR, "backend")
FRONTEND_DIR = os.path.join(BASE_DIR, "frontend")

npm_cmd = "npm.cmd" if sys.platform == "win32" else "npm"

print(f"[1/3] Launching Agent on 127.0.0.1:8765...")
agent_proc = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8765"],
    cwd=AGENT_DIR,
)

time.sleep(1)

print(f"[2/3] Launching Backend on 127.0.0.1:8000...")
backend_proc = subprocess.Popen(
    [sys.executable, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8000"],
    cwd=BACKEND_DIR,
)

time.sleep(1)

print(f"[3/3] Launching Frontend on 127.0.0.1:5173...")
frontend_proc = subprocess.Popen(
    [npm_cmd, "run", "dev"],
    cwd=FRONTEND_DIR,
)

print("=================================================================")
print(" All 3 services are active:")
print(" - Frontend Dashboard: http://localhost:5173 (or http://127.0.0.1:5173)")
print(" - Backend Core API:   http://127.0.0.1:8000")
print(" - Hardware Agent:     http://127.0.0.1:8765")
print("=================================================================")

try:
    while True:
        # Check if any process died
        if agent_proc.poll() is not None:
            print(f"[ALERT] Agent died with code {agent_proc.returncode}, restarting...")
            agent_proc = subprocess.Popen(
                [sys.executable, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8765"],
                cwd=AGENT_DIR,
            )
        if backend_proc.poll() is not None:
            print(f"[ALERT] Backend died with code {backend_proc.returncode}, restarting...")
            backend_proc = subprocess.Popen(
                [sys.executable, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8000"],
                cwd=BACKEND_DIR,
            )
        if frontend_proc.poll() is not None:
            print(f"[ALERT] Frontend died with code {frontend_proc.returncode}, restarting...")
            frontend_proc = subprocess.Popen(
                [npm_cmd, "run", "dev"],
                cwd=FRONTEND_DIR,
            )
        time.sleep(2)
except KeyboardInterrupt:
    print("Shutting down services...")
    for p in [frontend_proc, backend_proc, agent_proc]:
        try:
            p.terminate()
        except Exception:
            pass
