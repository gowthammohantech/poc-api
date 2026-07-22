from fastapi import FastAPI

from app.routers import chat, health, teams


def create_app() -> FastAPI:
    app = FastAPI(
        title="AI Core API",
        description="Models, vectors, agents, evals. Owns the contract.",
        version="0.1.0",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
    )

    app.include_router(health.router, prefix="/v1", tags=["health"])
    app.include_router(chat.router, prefix="/v1", tags=["chat"])
    app.include_router(teams.router, prefix="/v1", tags=["teams"])

    return app


# Convenience for `uvicorn app.main:app` if anyone drops the --factory flag
app = create_app()
