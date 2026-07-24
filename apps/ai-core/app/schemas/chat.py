from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=4000, examples=["what is HROpal?"])


class ChatResponse(BaseModel):
    reply: str = Field(
        ...,
        examples=[
            "HROpal is our enterprise HR and payroll platform, covering the full "
            "HR lifecycle from onboarding through payroll, compliance, and exit."
        ],
    )
