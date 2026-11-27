from fastapi import APIRouter
from app.schemas import AgentStatusResponse
from app.services import agent_client

router = APIRouter(tags=["agent"])


@router.get("/agent/status", response_model=AgentStatusResponse)
async def get_agent_status():
    """
    Query the local WiFiSense Agent for health and connectivity.
    Never crashes if the agent is offline, unreachable, or returns an error.
    """
    result = await agent_client.fetch_agent_status()
    return AgentStatusResponse(**result)
