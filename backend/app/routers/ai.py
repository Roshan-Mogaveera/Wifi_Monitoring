from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, Any, List, Optional
from app.services import groq_service, agent_client

router = APIRouter(prefix="/ai", tags=["ai"])


class DiagnoseRequest(BaseModel):
    telemetry: Optional[Dict[str, Any]] = None
    ping_data: Optional[Dict[str, Any]] = None


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    telemetry: Optional[Dict[str, Any]] = None


@router.post("/diagnose")
async def diagnose_network(req: DiagnoseRequest):
    """
    Run Groq-powered AI diagnostic analysis on live or supplied Wi-Fi telemetry.
    If no telemetry is provided, automatically captures live snapshot from agent.
    """
    telemetry = req.telemetry
    if not telemetry:
        telemetry = await agent_client.fetch_current_wifi()

    ping_data = req.ping_data
    if not ping_data:
        ping_data = await agent_client.execute_ping(target="8.8.8.8", count=3)

    return await groq_service.run_ai_diagnosis(telemetry=telemetry, ping_data=ping_data)


@router.post("/chat")
async def chat_troubleshoot(req: ChatRequest):
    """
    Interactive network troubleshooting assistant powered by Groq.
    """
    telemetry = req.telemetry
    if not telemetry:
        telemetry = await agent_client.fetch_current_wifi()

    messages_payload = [{"role": m.role, "content": m.content} for m in req.messages]
    reply = await groq_service.run_ai_chat(messages=messages_payload, telemetry=telemetry)
    return {"reply": reply}
