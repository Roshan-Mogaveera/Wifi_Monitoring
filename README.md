# WiFiSense AI – Intelligent Wi-Fi Dead Zone Detection and Network Experience Analyzer

> **Project status: Phase 1 complete, no real Wi-Fi measurement yet.**

WiFiSense AI is an intelligent network operations platform designed for Windows 10/11 to detect Wi-Fi dead zones, analyze radio-frequency (RF) propagation, and provide AI-assisted infrastructure diagnostics.

This repository contains the completed **Phase 1 Foundation**, delivering the multi-tier microservice architecture, strict loopback isolation, token-authenticated inter-service communication, database schema, and operational dashboard.

---

## 1. System Architecture

```
wifisense-ai/
  ├── README.md                  # Project documentation & quickstart
  ├── .gitignore                 # Git ignore rules (DB, env, venvs, artifacts)
  ├── .env.example               # Environment variables template
  ├── .env                       # Local development environment configuration
  ├── docs/
  │   ├── ARCHITECTURE.md        # Architecture, security model, and DB schema
  │   └── API.md                 # Implemented & planned endpoint reference
  ├── scripts/
  │   ├── start-agent.bat        # Launches Agent on 127.0.0.1:8765
  │   ├── start-backend.bat      # Launches Backend API on 127.0.0.1:8000
  │   └── start-frontend.bat     # Launches Vite Dashboard on localhost:5173
  ├── agent/                     # Local Hardware Telemetry Agent (FastAPI)
  │   ├── requirements.txt
  │   └── app/
  │       ├── __init__.py
  │       ├── config.py          # Reads AGENT_TOKEN, AGENT_HOST, AGENT_PORT
  │       ├── security.py        # Loopback check + X-Agent-Token validation
  │       └── main.py            # /health (200) and /wifi (501)
  ├── backend/                   # Core Backend Service (FastAPI + SQLAlchemy 2.x)
  │   ├── requirements.txt
  │   ├── app/
  │   │   ├── __init__.py
  │   │   ├── config.py          # Environment settings & Groq LLM config
  │   │   ├── database.py        # SQLite engine, SessionLocal, get_db, init_db
  │   │   ├── models.py          # 7 SQLAlchemy models
  │   │   ├── schemas.py         # Pydantic validation schemas
  │   │   ├── routers/
  │   │   │   ├── __init__.py
  │   │   │   ├── health.py      # GET /api/health (with DB check)
  │   │   │   └── agent.py       # GET /api/agent/status
  │   │   ├── services/
  │   │   │   ├── __init__.py
  │   │   │   └── agent_client.py# httpx client with 3s timeout
  │   │   ├── storage/
  │   │   │   └── .gitkeep
  │   │   └── main.py
  │   └── tests/
  │       ├── __init__.py
  │       └── test_health.py     # pytest test suite
  └── frontend/                  # React 18 + Vite + Tailwind CSS 3.4
      ├── package.json
      ├── vite.config.js
      ├── tailwind.config.js
      ├── postcss.config.js
      ├── index.html
      └── src/
          ├── api/client.js      # Fetch client wrapper
          ├── components/
          │   ├── Layout.jsx     # Responsive dark sidebar navigation (9 routes)
          │   └── StatusCard.jsx # Service health inspection card
          ├── pages/
          │   ├── Overview.jsx   # Real-time health cards & refresh control
          │   └── PlaceholderPage.jsx # Placeholder for future phases
          ├── App.jsx
          ├── index.css
          └── main.jsx
```

---

## 2. Prerequisites

- **Target OS**: Windows 10 or Windows 11 (64-bit)
- **Python**: Version 3.11 or later
- **Node.js**: Version 20 or later (with `npm`)

---

## 3. Configuration & Security

### Generating a Secure AGENT_TOKEN

To protect the local telemetry agent from unauthorized loopback calls, generate a cryptographically strong 48-character token using Python:

```powershell
python -c "import secrets; print(secrets.token_hex(24))"
```

Paste this value into your `.env` file for both `AGENT_TOKEN`:
```ini
AGENT_TOKEN=your_generated_token_here
```

### Environment Variables (`.env`)

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `AGENT_HOST` | `127.0.0.1` | Loopback bind address for Agent |
| `AGENT_PORT` | `8765` | Port for Agent service |
| `AGENT_TOKEN` | `wifisense-foundation-secure-token-2026` | Shared secret header (`X-Agent-Token`) |
| `AGENT_URL` | `http://127.0.0.1:8765` | Target URL used by Backend to reach Agent |
| `DATABASE_URL` | `sqlite:///./wifisense.db` | SQLAlchemy SQLite database path |
| `FRONTEND_ORIGIN` | `http://localhost:5173` | Allowed origin for Backend CORS |
| `GROQ_API_KEY` | *(empty)* | Groq API Key for Phase 3 AI assistant |
| `GROQ_MODEL` | `llama-3.3-70b-versatile` | Groq LLM model name |

---

## 4. Running the Services

You can start the three services using the provided Windows batch scripts inside the `scripts/` folder or manually via CLI.

### Option A: Using Windows Batch Scripts

1. **Start Agent**: Double click `scripts\start-agent.bat` (starts on `127.0.0.1:8765`).
2. **Start Backend**: Double click `scripts\start-backend.bat` (starts on `127.0.0.1:8000`).
3. **Start Frontend**: Double click `scripts\start-frontend.bat` (starts on `http://localhost:5173`).

Each script automatically provisions its own virtual environment (`.venv`), installs requirements if missing, and launches the service.

### Option B: Manual Terminal Execution

#### 1. Hardware Monitoring Agent
```powershell
cd wifisense-ai/agent
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8765
```

#### 2. Backend API Service
```powershell
cd wifisense-ai/backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

#### 3. Frontend Dashboard
```powershell
cd wifisense-ai/frontend
npm install
npm run dev
```

---

## 5. Testing & Verification

Run the automated backend test suite using `pytest`:

```powershell
cd wifisense-ai/backend
.venv\Scripts\activate
pytest -v
```

All tests verify `/api/health`, `/api/agent/status` under reachable, offline, and unauthorized conditions.
