# WiFiSense AI – API Specification

This document details all API endpoints across the WiFiSense AI ecosystem, distinguishing between implemented Phase 1 foundation endpoints and planned Phase 2/3 endpoints.

---

## 1. Implemented Endpoints (Phase 1)

### Backend Service (`127.0.0.1:8000`)

#### `GET /api/health`
- **Status**: Implemented (Phase 1)
- **Description**: Verifies backend service status, runs a live test query against the SQLite database, and reports Groq LLM credential configuration.
- **Request Headers**: None
- **Response** (`200 OK`):
  ```json
  {
    "status": "ok",
    "service": "wifisense-backend",
    "version": "0.1.0",
    "database": "ok",
    "ai_configured": false
  }
  ```

#### `GET /api/agent/status`
- **Status**: Implemented (Phase 1)
- **Description**: Proxies an authenticated health check to the local WiFiSense Agent. Never raises 500 when the agent is unreachable or rejects credentials.
- **Request Headers**: None
- **Response (Agent Online - `200 OK`)**:
  ```json
  {
    "reachable": true,
    "detail": {
      "status": "ok",
      "service": "wifisense-agent",
      "version": "0.1.0"
    }
  }
  ```
- **Response (Agent Offline - `200 OK`)**:
  ```json
  {
    "reachable": false,
    "detail": "connection refused: agent is offline or unreachable at configured port"
  }
  ```
- **Response (Invalid Token - `200 OK`)**:
  ```json
  {
    "reachable": false,
    "detail": "unauthorized: invalid or missing agent token"
  }
  ```

---

### Hardware Agent Service (`127.0.0.1:8765`)

#### `GET /health`
- **Status**: Implemented (Phase 1)
- **Description**: Returns agent status. Requires loopback IP and valid `X-Agent-Token` header.
- **Request Headers**:
  - `X-Agent-Token: <AGENT_TOKEN>`
- **Response** (`200 OK`):
  ```json
  {
    "status": "ok",
    "service": "wifisense-agent",
    "version": "0.1.0"
  }
  ```
- **Errors**:
  - `401 Unauthorized`: Token missing or mismatch
  - `403 Forbidden`: Non-loopback client IP

#### `GET /wifi`
- **Status**: Implemented Placeholder (Phase 1)
- **Description**: Endpoint reserved for Phase 2 native Windows Wi-Fi scanning.
- **Request Headers**:
  - `X-Agent-Token: <AGENT_TOKEN>`
- **Response** (`501 Not Implemented`):
  ```json
  {
    "detail": "Not implemented until Phase 2"
  }
  ```

---

## 2. Planned Endpoints (Phase 2 & Phase 3)

### Hardware Agent Service (`127.0.0.1:8765`)
- `GET /wifi/scan`: Scans nearby BSSIDs, signal strength, channel, and frequency band using Windows Native WLAN API.
- `GET /wifi/current`: Returns active connection metrics (adapter name, link speed, SSID, RSSI dBm).
- `POST /ping`: Performs active ICMP/TCP ping sequence to evaluate minimum, average, and maximum latency and packet loss percentage.

### Backend Service (`127.0.0.1:8000`)
- `GET /api/locations` & `POST /api/locations`: Manage physical facility zones.
- `GET /api/measurements` & `POST /api/measurements`: Capture and query Wi-Fi metric snapshots.
- `GET /api/floor-plans` & `POST /api/floor-plans`: Upload architectural map images and fetch coordinate markers.
- `GET /api/heatmaps/{floor_plan_id}`: Generate IDW signal propagation matrix.
- `GET /api/issues`: List detected Wi-Fi dead zones, high jitter, and channel congestion issues.
- `POST /api/ai/diagnose`: Submit telemetry data to Groq LLM for fast, actionable remediation recommendations.
- `POST /api/reports/generate`: Generate and download a PDF report via ReportLab.
