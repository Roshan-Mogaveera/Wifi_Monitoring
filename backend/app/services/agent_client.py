import httpx
import logging
from typing import Dict, Any, List, Optional
from app.config import settings

logger = logging.getLogger("wifisense.agent_client")


async def fetch_agent_status() -> dict:
    """Contact the local WiFiSense Agent /health endpoint over HTTP."""
    target_url = f"{settings.AGENT_URL.rstrip('/')}/health"
    headers = {"X-Agent-Token": settings.AGENT_TOKEN}

    try:
        async with httpx.AsyncClient(timeout=3.0) as client:
            response = await client.get(target_url, headers=headers)
            if response.status_code == 200:
                try:
                    payload = response.json()
                except Exception:
                    payload = response.text
                return {"reachable": True, "detail": payload}
            elif response.status_code == 401:
                return {"reachable": False, "detail": "unauthorized: invalid or missing agent token"}
            elif response.status_code == 403:
                return {"reachable": False, "detail": "forbidden: request rejected by agent loopback IP filter"}
            else:
                return {"reachable": False, "detail": f"agent error: HTTP {response.status_code}"}
    except httpx.ConnectError:
        return {"reachable": False, "detail": "connection refused: agent is offline or unreachable at configured port"}
    except httpx.TimeoutException:
        return {"reachable": False, "detail": "timeout: agent did not respond within 3 seconds"}
    except Exception as exc:
        return {"reachable": False, "detail": f"connection error: {str(exc)}"}


async def fetch_current_wifi() -> Dict[str, Any]:
    """Retrieve live connected Wi-Fi adapter telemetry from agent."""
    target_url = f"{settings.AGENT_URL.rstrip('/')}/wifi"
    headers = {"X-Agent-Token": settings.AGENT_TOKEN}

    try:
        async with httpx.AsyncClient(timeout=4.0) as client:
            response = await client.get(target_url, headers=headers)
            if response.status_code == 200:
                return response.json()
            return {"error": f"Agent returned HTTP {response.status_code}", "connected": False}
    except Exception as exc:
        return {"error": str(exc), "connected": False}


async def fetch_nearby_networks() -> List[Dict[str, Any]]:
    """Retrieve nearby visible Wi-Fi networks scan from agent."""
    target_url = f"{settings.AGENT_URL.rstrip('/')}/wifi/networks"
    headers = {"X-Agent-Token": settings.AGENT_TOKEN}

    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            response = await client.get(target_url, headers=headers)
            if response.status_code == 200:
                return response.json()
            return []
    except Exception:
        return []


async def execute_ping(target: str = "8.8.8.8", count: int = 4) -> Dict[str, Any]:
    """Trigger an active ICMP ping test through the agent."""
    target_url = f"{settings.AGENT_URL.rstrip('/')}/network/ping"
    headers = {"X-Agent-Token": settings.AGENT_TOKEN}

    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            response = await client.post(target_url, json={"target": target, "count": count}, headers=headers)
            if response.status_code == 200:
                return response.json()
            return {"error": f"Agent returned HTTP {response.status_code}", "success": False}
    except Exception as exc:
        return {"error": str(exc), "success": False}
