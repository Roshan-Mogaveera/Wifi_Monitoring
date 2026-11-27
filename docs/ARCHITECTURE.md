# WiFiSense AI – Architecture Specification

## 1. High-Level Architecture Overview

WiFiSense AI employs a decoupled three-tier architecture specifically engineered for Windows 10/11 environments. The platform is designed around strict loopback boundary isolation to prevent exposure of sensitive network telemetry.

```mermaid
graph TD
    subgraph Browser ["Host Browser Environment"]
        UI["React 18 + Vite Frontend<br/>http://localhost:5173"]
    end

    subgraph BackendTier ["Backend Core Service"]
        API["FastAPI Backend<br/>127.0.0.1:8000"]
        DB[("SQLite Database<br/>wifisense.db (SQLAlchemy 2.x)")]
        HTTPX["HTTPX Async Client<br/>(3s Timeout + Token Auth)"]
        API --> DB
        API --> HTTPX
    end

    subgraph AgentTier ["Hardware Telemetry Agent"]
        Agent["FastAPI Agent<br/>127.0.0.1:8765"]
        Filter["Loopback & Token Security Guard<br/>(HTTP 401 / 403)"]
        WinWLAN["Windows 10/11 Native WLAN API<br/>(Phase 2)"]
        Filter --> Agent
        Agent -.-> WinWLAN
    end

    UI -->|"REST / JSON (CORS restricted)"| API
    HTTPX -->|"X-Agent-Token Header"| Filter
```

---

## 2. Security Model & Isolation Guarantees

1. **Loopback Only (`127.0.0.1`)**:
   - Every service is explicitly configured to bind to `127.0.0.1` (never `0.0.0.0`).
   - Prevents external local network peers from querying the agent, inspecting Wi-Fi metrics, or tampering with the database.

2. **Defense-in-Depth Agent Security**:
   - **IP Whitelisting**: Requests reaching the Agent must originate from a verified loopback address (`127.0.0.1`, `::1`, `localhost`). Non-loopback attempts are rejected with `HTTP 403 Forbidden`.
   - **Token Authentication**: All requests to the Agent must present an `X-Agent-Token` HTTP header matching the server's configured `AGENT_TOKEN`. Invalid or missing tokens receive `HTTP 401 Unauthorized`.

3. **Backend CORS Control**:
   - The FastAPI backend limits Cross-Origin Resource Sharing exclusively to `FRONTEND_ORIGIN` (default `http://localhost:5173`), prohibiting arbitrary web origins from accessing local API routes.

4. **Zero Frontend Secrets**:
   - The `AGENT_TOKEN` and Groq API keys are strictly stored on the server-side environment (`.env`).
   - The frontend communicates only with the Backend API and has zero knowledge of the Agent token.

---

## 3. Pull-Based Agent Design

WiFiSense AI adheres to a strict **pull-based telemetry architecture**:
- The Agent operates as an autonomous, read-only telemetry server. It does **not** push background packets or maintain persistent push sockets to the backend.
- The Backend issues on-demand HTTP requests through an asynchronous `httpx.AsyncClient` with a strict 3-second timeout constraint.
- If the Agent is stopped, rebooting, or unresponsive, the Backend gracefully catches `httpx.ConnectError` and `httpx.TimeoutException`, returning structured diagnostics (`{"reachable": false, "detail": "..."}`) without crashing.

---

## 4. Database Schema (SQLAlchemy 2.x Models)

WiFiSense AI utilizes SQLite via SQLAlchemy 2.x across 7 tables designed to support current health state, floor plan coordinates, and future telemetry analysis:

### 1. `settings`
- Stores system-level configuration parameters, analysis thresholds, and operational flags.
- **Columns**: `key` (PK, String), `value_json` (Text).

### 2. `locations`
- Physical rooms, zones, offices, or coordinate stations inside a monitored facility.
- **Columns**: `id` (PK, Integer), `name` (String, Unique), `description` (Text), `created_at` (DateTime).

### 3. `measurements`
- Point-in-time RF snapshots and latency metrics. All metric fields are nullable to accurately represent missing hardware adapter telemetry.
- **Columns**: `id` (PK), `location_id` (FK -> locations.id), `recorded_at` (DateTime), `is_simulated` (Boolean, default False), `ssid` (String), `bssid` (String), `signal_percent` (Integer), `rssi_dbm` (Integer), `rssi_is_estimated` (Boolean), `band` (String), `channel` (Integer), `radio_type` (String), `adapter_name` (String), `link_speed_mbps` (Float), `connection_status` (String), `latency_min_ms` (Float), `latency_avg_ms` (Float), `latency_max_ms` (Float), `packet_loss_pct` (Float), `ping_target` (String), `ping_count` (Integer), `download_mbps` (Float), `upload_mbps` (Float), `notes` (Text).

### 4. `floor_plans`
- Ingested architectural maps for indoor positioning and heatmaps.
- **Columns**: `id` (PK), `name` (String), `image_path` (String), `width_px` (Integer), `height_px` (Integer), `uploaded_at` (DateTime).

### 5. `markers`
- 2D percentage coordinates mapped on a floor plan referencing a specific measurement.
- **Columns**: `id` (PK), `floor_plan_id` (FK -> floor_plans.id), `measurement_id` (FK -> measurements.id), `x_pct` (Float), `y_pct` (Float).

### 6. `issues`
- Identified anomalies, dead zones, excessive interference, or packet loss events.
- **Columns**: `id` (PK), `measurement_id` (FK -> measurements.id), `category` (String), `severity` (String), `score` (Float), `reason` (Text), `suggested_action` (Text), `detected_at` (DateTime).

### 7. `reports`
- Saved performance audits, AI summaries, and exportable ReportLab PDF dossiers.
- **Columns**: `id` (PK), `title` (String), `file_path` (String), `ai_summary` (Text), `created_at` (DateTime).
