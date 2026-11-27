from fastapi import Request, HTTPException, status
from app.config import settings

LOOPBACK_HOSTS = {"127.0.0.1", "::1", "localhost", "testclient"}


async def verify_agent_access(request: Request) -> bool:
    """
    Security dependency for WiFiSense Agent:
    1. Rejects clients whose IP is not loopback (HTTP 403 Forbidden).
    2. Rejects requests lacking a matching X-Agent-Token header (HTTP 401 Unauthorized).
    """
    client_host = request.client.host if request.client else None

    # Check loopback interface
    if not client_host or client_host not in LOOPBACK_HOSTS:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Forbidden: Agent accepts loopback connections only.",
        )

    # Check X-Agent-Token header
    token = request.headers.get("X-Agent-Token")
    if not token or token != settings.AGENT_TOKEN:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Unauthorized: Missing or invalid X-Agent-Token header.",
        )

    return True
