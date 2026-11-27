import pytest
import httpx
from fastapi.testclient import TestClient
from unittest.mock import patch, AsyncMock, MagicMock
from app.main import app
from app.services import agent_client

client = TestClient(app)


def test_health_endpoint():
    """Verify /api/health returns 200, status 'ok', and database 'ok'."""
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["service"] == "wifisense-backend"
    assert data["version"] == "0.1.0"
    assert data["database"] == "ok"
    assert isinstance(data["ai_configured"], bool)


def test_agent_status_when_offline():
    """Verify /api/agent/status returns 200 with reachable=False when agent is dead."""
    with patch(
        "app.services.agent_client.fetch_agent_status",
        new_callable=AsyncMock,
        return_value={
            "reachable": False,
            "detail": "connection refused: agent is offline or unreachable at configured port",
        },
    ):
        response = client.get("/api/agent/status")
        assert response.status_code == 200
        data = response.json()
        assert data["reachable"] is False
        assert "connection refused" in data["detail"].lower()


def test_agent_status_when_unauthorized():
    """Verify /api/agent/status handles 401 unauthorized gracefully."""
    with patch(
        "app.services.agent_client.fetch_agent_status",
        new_callable=AsyncMock,
        return_value={
            "reachable": False,
            "detail": "unauthorized: invalid or missing agent token",
        },
    ):
        response = client.get("/api/agent/status")
        assert response.status_code == 200
        data = response.json()
        assert data["reachable"] is False
        assert "unauthorized" in data["detail"].lower()


def test_agent_status_when_online():
    """Verify /api/agent/status returns 200 with reachable=True when agent responds."""
    mock_agent_payload = {
        "status": "ok",
        "service": "wifisense-agent",
        "version": "0.1.0",
    }
    with patch(
        "app.services.agent_client.fetch_agent_status",
        new_callable=AsyncMock,
        return_value={"reachable": True, "detail": mock_agent_payload},
    ):
        response = client.get("/api/agent/status")
        assert response.status_code == 200
        data = response.json()
        assert data["reachable"] is True
        assert data["detail"]["service"] == "wifisense-agent"


@pytest.mark.anyio
async def test_fetch_agent_status_direct_unreachable():
    """Direct test of fetch_agent_status when hitting an unreachable port."""
    with patch.object(agent_client.settings, "AGENT_URL", "http://127.0.0.1:59999"):
        result = await agent_client.fetch_agent_status()
        assert result["reachable"] is False
        assert "connection refused" in result["detail"].lower() or "connection error" in result["detail"].lower()


@pytest.mark.anyio
async def test_fetch_agent_status_direct_timeout():
    """Direct test of fetch_agent_status when request times out."""
    with patch("httpx.AsyncClient.get", side_effect=httpx.TimeoutException("Read timed out")):
        result = await agent_client.fetch_agent_status()
        assert result["reachable"] is False
        assert "timeout" in result["detail"].lower()
