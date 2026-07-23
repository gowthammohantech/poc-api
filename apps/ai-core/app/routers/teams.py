import logging

from fastapi import APIRouter

from app.schemas.teams import TeamsRequest, TeamsResponse
from app.services.llm import generate_reply

router = APIRouter()
logger = logging.getLogger(__name__)

_FALLBACK_REPLY = "Sorry, I'm having trouble right now. Please try again in a moment."


@router.post(
    "/teams",
    response_model=TeamsResponse,
    summary="Handle a Microsoft Teams message",
    description="Generates a reply via the LLM (OpenAI SDK -> OpenRouter).",
)
def teams(req: TeamsRequest) -> TeamsResponse:
    # conversation_id / user_id / channel are carried through so Teams context survives.
    # TODO: use conversation_id/user_id for multi-turn memory once storage lands.
    try:
        reply = generate_reply(req.message)
    except Exception:
        # Keep the bot responsive; surface the real cause in logs.
        logger.exception("LLM reply failed for conversation %s", req.conversation_id)
        reply = _FALLBACK_REPLY

    return TeamsResponse(reply=reply, conversation_id=req.conversation_id)
