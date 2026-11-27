from typing import Any, Optional
from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Schema for Backend health status response."""

    status: str
    service: str
    version: str
    database: str
    ai_configured: bool


class AgentStatusResponse(BaseModel):
    """Schema for Monitoring Agent connectivity status response."""

    reachable: bool
    detail: Any
