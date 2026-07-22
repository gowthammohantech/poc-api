from fastapi import APIRouter

from app.schemas.chat import ChatRequest, ChatResponse

router = APIRouter()


@router.post(
    "/chat",
    response_model=ChatResponse,
    summary="Chat with the bot",
    description="Echo stub. Replace the body with a real model call once wiring lands.",
)
def chat(req: ChatRequest) -> ChatResponse:
    # TODO: swap for real model call (owns model choice, prompt, retrieval, tools).
    return ChatResponse(reply=f"echo: {req.message}")
