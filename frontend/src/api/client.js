/**
 * API client wrapper for WiFiSense Backend service.
 */
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');

async function fetchJson(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      const errorMessage =
        (data && (data.detail || data.message || data.error)) || `HTTP ${res.status}: ${res.statusText}`;
      return {
        ok: false,
        status: res.status,
        data,
        error: errorMessage,
      };
    }

    return {
      ok: true,
      status: res.status,
      data,
      error: null,
    };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: err.message || 'Network connection failed (Backend unreachable)',
    };
  }
}

export const api = {
  // Health & Service Check
  getHealth: () => fetchJson('/api/health'),
  getAgentStatus: () => fetchJson('/api/agent/status'),

  // Wi-Fi Telemetry & Scanning
  getCurrentWifi: () => fetchJson('/api/wifi/current'),
  getNearbyNetworks: () => fetchJson('/api/wifi/networks'),
  runPing: (target = '8.8.8.8', count = 4) =>
    fetchJson('/api/wifi/ping', {
      method: 'POST',
      body: JSON.stringify({ target, count }),
    }),

  // AI Diagnosis & Troubleshooting
  runAiDiagnosis: (telemetry = null, ping_data = null) =>
    fetchJson('/api/ai/diagnose', {
      method: 'POST',
      body: JSON.stringify({ telemetry, ping_data }),
    }),

  sendAiChat: (messages, telemetry = null) =>
    fetchJson('/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ messages, telemetry }),
    }),
};
