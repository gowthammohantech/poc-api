import logging

from fastapi import APIRouter

from app.schemas.chat import ChatRequest, ChatResponse
from app.services.llm import FALLBACK_REPLY, generate_reply

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post(
    "/chat",
    response_model=ChatResponse,
    summary="Chat with the bot",
    description="Generates a reply as Lixi via the LLM (OpenAI SDK -> OpenRouter).",
)
def chat(req: ChatRequest) -> ChatResponse:
    try:
        reply = generate_reply(req.message)
    except Exception:
        # Keep the endpoint responsive; surface the real cause in logs.
        logger.exception("LLM reply failed")
        reply = FALLBACK_REPLY

    return ChatResponse(reply=reply)
