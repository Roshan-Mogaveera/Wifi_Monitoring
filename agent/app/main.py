from fastapi import FastAPI, Depends, status, Query
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional
from app.config import settings
from app.security import verify_agent_access
from app.scanner import get_current_wifi_interface, get_nearby_networks, run_ping_test

app = FastAPI(
    title="WiFiSense Agent",
    description="Local hardware and network monitoring agent for Windows 10/11",
    version="0.2.0",
)


class PingRequest(BaseModel):
    target: str = "8.8.8.8"
    count: int = 4


@app.get("/health", dependencies=[Depends(verify_agent_access)])
async def get_health():
    """Agent health status endpoint. Protected by loopback check and X-Agent-Token."""
    return {
        "status": "ok",
        "service": "wifisense-agent",
        "version": "0.2.0",
    }


@app.get("/wifi", dependencies=[Depends(verify_agent_access)])
async def get_wifi_status():
    """Returns live Windows Wi-Fi adapter connection telemetry."""
    return get_current_wifi_interface()


@app.get("/wifi/networks", dependencies=[Depends(verify_agent_access)])
async def get_wifi_networks():
    """Scans and returns all nearby visible Wi-Fi access points."""
    return get_nearby_networks()


@app.post("/network/ping", dependencies=[Depends(verify_agent_access)])
async def post_ping_test(req: PingRequest):
    """Executes an active ICMP ping benchmark."""
    return run_ping_test(target=req.target, count=req.count)


@app.get("/network/ping", dependencies=[Depends(verify_agent_access)])
async def get_ping_test(target: str = Query("8.8.8.8"), count: int = Query(4)):
    """Executes an active ICMP ping benchmark via GET query."""
    return run_ping_test(target=target, count=count)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "app.main:app",
        host=settings.AGENT_HOST,
        port=settings.AGENT_PORT,
        reload=False,
    )
