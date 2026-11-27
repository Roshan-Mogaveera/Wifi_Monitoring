from fastapi import APIRouter, Query
from pydantic import BaseModel
from typing import Dict, Any, List
from app.services import agent_client

router = APIRouter(prefix="/wifi", tags=["telemetry"])


class PingRequest(BaseModel):
    target: str = "8.8.8.8"
    count: int = 4


@router.get("/current")
async def get_current_telemetry():
    """Returns live Wi-Fi connection metrics from the agent."""
    return await agent_client.fetch_current_wifi()


@router.get("/networks")
async def get_nearby_networks():
    """Returns nearby visible Wi-Fi access points."""
    return await agent_client.fetch_nearby_networks()


@router.post("/ping")
async def post_ping(req: PingRequest):
    """Executes ping test against target host."""
    return await agent_client.execute_ping(target=req.target, count=req.count)
