from pydantic import BaseModel, Field


class TeamsRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000, examples=["what is HROpal?"])
    conversation_id: str = Field(..., examples=["conv-123"])
    user_id: str = Field(..., examples=["user-abc"])
    channel: str = Field("msteams", examples=["msteams"])


class TeamsResponse(BaseModel):
    reply: str = Field(
        ...,
        examples=[
            "HROpal is our enterprise HR and payroll platform, covering the full "
            "HR lifecycle from onboarding through payroll, compliance, and exit."
        ],
    )
    conversation_id: str = Field(..., examples=["conv-123"])
