from fastapi import APIRouter

from app.schemas.teams import TeamsRequest, TeamsResponse

router = APIRouter()


@router.post(
    "/teams",
    response_model=TeamsResponse,
    summary="Handle a Microsoft Teams message",
    description="Channel-aware echo stub. Replace the body with a real model call once wiring lands.",
)
def teams(req: TeamsRequest) -> TeamsResponse:
    # TODO: swap for real model call (owns model choice, prompt, retrieval, tools).
    # conversation_id / user_id / channel are carried through so Teams context survives.
    return TeamsResponse(
        reply=f"echo: {req.message}",
        conversation_id=req.conversation_id,
    )
