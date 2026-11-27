import json
import logging
from typing import Dict, Any, List, Optional
from groq import Groq
from app.config import settings

logger = logging.getLogger("wifisense.groq")

# Preferred models in priority order based on user account capabilities
PREFERRED_MODELS = [
    settings.GROQ_MODEL,
    "qwen/qwen3.8-27b",
    "openai/gpt-oss-120b",
    "openai/gpt-oss-20b",
]


def get_groq_client() -> Optional[Groq]:
    """Instantiate Groq client if key is configured."""
    if not settings.ai_configured:
        return None
    try:
        return Groq(api_key=settings.GROQ_API_KEY)
    except Exception as exc:
        logger.error("Failed to initialize Groq client: %s", exc)
        return None


def call_groq_with_fallback(client: Groq, messages: List[Dict[str, str]], max_tokens: int = 1000) -> str:
    """Call Groq API with automatic fallback across available account models."""
    errors = []
    for model_name in PREFERRED_MODELS:
        try:
            response = client.chat.completions.create(
                model=model_name,
                messages=messages,
                temperature=0.3,
                max_tokens=max_tokens,
            )
            content = response.choices[0].message.content or ""
            if content.strip():
                return content.strip()
        except Exception as exc:
            errors.append(f"{model_name}: {exc}")
            continue

    raise RuntimeError(f"All Groq model attempts failed: {'; '.join(errors)}")


async def run_ai_diagnosis(telemetry: Dict[str, Any], ping_data: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    """
    Perform comprehensive AI-powered network diagnosis on real Wi-Fi telemetry and ping metrics.
    """
    client = get_groq_client()
    if not client:
        return {
            "ai_available": False,
            "message": "Groq API Key is not configured. Please add GROQ_API_KEY in .env.",
            "health_score": 75,
            "rating": "Unknown",
            "issues": [],
            "root_cause": "AI engine disabled.",
            "recommendations": ["Configure GROQ_API_KEY in .env to enable deep troubleshooting."],
        }

    # Prepare structured summary for LLM
    context_text = f"""
Current Wi-Fi Telemetry:
- SSID: {telemetry.get('ssid', 'Unknown')}
- BSSID: {telemetry.get('bssid', 'Unknown')}
- Signal Strength: {telemetry.get('signal_percent', 0)}%
- RSSI: {telemetry.get('rssi_dbm', 'N/A')} dBm
- Frequency Band: {telemetry.get('band', 'N/A')}
- Channel: {telemetry.get('channel', 'N/A')}
- Radio Type: {telemetry.get('radio_type', 'N/A')}
- Link Speed: {telemetry.get('link_speed_mbps', 'N/A')} Mbps
- Connection State: {telemetry.get('connection_status', 'Unknown')}
- Adapter: {telemetry.get('adapter_name', 'Unknown')}

Ping Performance Benchmark:
- Target: {ping_data.get('target', '8.8.8.8') if ping_data else 'N/A'}
- Average Latency: {ping_data.get('latency_avg_ms', 'N/A') if ping_data else 'N/A'} ms
- Min / Max Latency: {ping_data.get('latency_min_ms', 'N/A') if ping_data else 'N/A'} ms / {ping_data.get('latency_max_ms', 'N/A') if ping_data else 'N/A'} ms
- Packet Loss: {ping_data.get('packet_loss_pct', 0) if ping_data else 0}%
"""

    system_prompt = """You are WiFiSense AI, an expert Network Engineer and Wireless RF Specialist.
Analyze the provided real Wi-Fi telemetry and ping metrics. Identify dead zones, signal attenuation, interference, high latency, or speed bottlenecks.
You MUST respond with valid JSON matching this exact structure:
{
  "health_score": <integer from 0 to 100>,
  "rating": "<Excellent | Good | Fair | Degraded | Critical>",
  "dead_zone_status": "<None | Borderline | Severe Dead Zone>",
  "issues": [
    {
      "category": "<Signal Strength | Latency | Packet Loss | Channel Congestion | Link Speed>",
      "severity": "<critical | warning | info>",
      "summary": "<one clear sentence>",
      "impact": "<impact on gaming, video calls, or browsing>"
    }
  ],
  "root_cause_analysis": "<2-3 concise sentences detailing root cause of issues>",
  "recommendations": [
    "<actionable, numbered step-by-step fix recommendation>"
  ]
}
Return ONLY the raw JSON without markdown code fences or backticks.
"""

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": f"Analyze this network snapshot:\n{context_text}"},
    ]

    try:
        raw_output = call_groq_with_fallback(client, messages, max_tokens=1000)
        # Clean json output if enclosed in markdown blocks
        cleaned = raw_output.replace("```json", "").replace("```", "").strip()
        data = json.loads(cleaned)
        data["ai_available"] = True
        return data
    except Exception as exc:
        logger.error("AI diagnosis parsing failed: %s", exc)
        return {
            "ai_available": True,
            "error": str(exc),
            "health_score": 70,
            "rating": "Fair",
            "dead_zone_status": "None",
            "issues": [
                {
                    "category": "Analysis",
                    "severity": "info",
                    "summary": "AI generated text summary",
                    "impact": "General diagnostic review",
                }
            ],
            "root_cause_analysis": raw_output if "raw_output" in locals() else str(exc),
            "recommendations": [
                "Move closer to your wireless access point or router.",
                "Ensure you are using 5 GHz band instead of 2.4 GHz when possible.",
            ],
        }


async def run_ai_chat(messages: List[Dict[str, str]], telemetry: Optional[Dict[str, Any]] = None) -> str:
    """
    Interactive network troubleshooting chat assistant.
    """
    client = get_groq_client()
    if not client:
        return "Groq AI is currently not configured. Please set your GROQ_API_KEY in .env."

    context = ""
    if telemetry:
        context = f"""
LIVE USER NETWORK CONTEXT:
- Connected SSID: {telemetry.get('ssid', 'Unknown')}
- Signal Strength: {telemetry.get('signal_percent', 'N/A')}%
- RSSI: {telemetry.get('rssi_dbm', 'N/A')} dBm
- Frequency Band: {telemetry.get('band', 'N/A')}
- Channel: {telemetry.get('channel', 'N/A')}
- Link Speed: {telemetry.get('link_speed_mbps', 'N/A')} Mbps
- Status: {telemetry.get('connection_status', 'Unknown')}
"""

    system_instruction = f"""You are the WiFiSense AI Network Operations & Troubleshooting Assistant.
You specialize in Wi-Fi signal propagation, dead zone mitigation, latency diagnosis, and home/enterprise network optimization.
Provide concise, technical yet user-friendly answers. Use bullet points and clear formatting.
{context}
"""

    payload_messages = [{"role": "system", "content": system_instruction}]
    # Append recent conversation history
    for m in messages[-8:]:
        payload_messages.append({"role": m["role"], "content": m["content"]})

    try:
        return call_groq_with_fallback(client, payload_messages, max_tokens=800)
    except Exception as exc:
        return f"Troubleshooting service error: {str(exc)}"
