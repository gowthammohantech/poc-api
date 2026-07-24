# Lixi-API — Platform

Two services, one contract. A monorepo housing the **Gateway** (NestJS + Fastify) and **AI Core** (FastAPI) services with a shared OpenAPI contract.

---

## Table of Contents

- [Architecture Overview](#architecture-overview)
- [Repository Structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Clone the Repository](#1-clone-the-repository)
  - [2. Environment Setup](#2-environment-setup)
  - [3. Running with Docker (Recommended)](#3-running-with-docker-recommended)
  - [4. Running Services Locally (Without Docker)](#4-running-services-locally-without-docker)
- [Available Commands Reference](#available-commands-reference)
- [API Endpoints](#api-endpoints)
- [Swagger / API Documentation](#swagger--api-documentation)
- [Lixi Persona & Product Knowledge](#lixi-persona--product-knowledge)
- [Shared Proto — Contract Management](#shared-proto--contract-management)
- [Development Workflow](#development-workflow)
- [Ground Rules](#ground-rules)
- [Troubleshooting](#troubleshooting)

---

## Architecture Overview

```
┌────────────────┐         HTTP (JSON)         ┌─────────────────┐
│    Gateway      │ ──────────────────────────► │    AI Core       │
│  NestJS/Fastify │                             │    FastAPI       │
│  Port 3000      │                             │    Port 8000     │
│                 │                             │                  │
│  • Auth         │   ◄── shared-proto ──►      │  • Models        │
│  • Tenancy      │   (OpenAPI contract)        │  • Vectors       │
│  • Rate Limits  │                             │  • Agents        │
│  • Audit        │                             │  • Evals         │
│  • Orchestration│                             │                  │
└────────────────┘                             └─────────────────┘
```

- **Gateway** (`apps/gateway`) — The public-facing API built with **NestJS + Fastify**. Handles authentication, tenancy, rate limiting, audit logging, and orchestration. It forwards all AI/model work to `ai-core`.
- **AI Core** (`apps/ai-core`) — The internal AI service built with **FastAPI (Python)**. Owns all model calls, vector operations, agents, and evaluations.
- **Shared Proto** (`packages/shared-proto`) — Houses the OpenAPI specification emitted by `ai-core` and the generated TypeScript client consumed by `gateway`.

---

## Repository Structure

```
Lixi-API/
├── apps/
│   ├── gateway/                   # NestJS + Fastify (TypeScript)
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── nest-cli.json
│   │   └── src/
│   │       ├── main.ts            # App bootstrap (Fastify adapter, Swagger, validation)
│   │       ├── app.module.ts      # Root module (imports HealthModule, ChatModule)
│   │       ├── health/
│   │       │   ├── health.module.ts
│   │       │   └── health.controller.ts   # GET /v1/health
│   │       └── chat/
│   │           ├── chat.module.ts
│   │           ├── chat.controller.ts     # POST /v1/chat
│   │           ├── chat.service.ts        # Proxies requests to ai-core
│   │           └── dto/
│   │               └── chat.dto.ts        # Request/Response DTOs with validation
│   │
│   └── ai-core/                   # FastAPI (Python)
│       ├── Dockerfile
│       ├── requirements.txt
│       └── app/
│           ├── __init__.py
│           ├── main.py            # App factory (create_app), router registration
│           ├── routers/
│           │   ├── __init__.py
│           │   ├── health.py      # GET /v1/health
│           │   ├── chat.py        # POST /v1/chat
│           │   └── teams.py       # POST /v1/teams (Microsoft Teams messages)
│           ├── schemas/
│           │   ├── __init__.py
│           │   ├── chat.py        # Pydantic models (ChatRequest, ChatResponse)
│           │   └── teams.py       # Pydantic models (TeamsRequest, TeamsResponse)
│           ├── services/
│           │   ├── __init__.py
│           │   ├── llm.py         # OpenAI SDK -> OpenRouter, generate_reply()
│           │   └── persona.py     # Composes the system prompt from prompts/
│           └── prompts/
│               ├── __init__.py
│               ├── persona.md     # Who Lixi is, tone, grounding rules
│               └── products.md    # Static Elixir Global product knowledge
│
├── packages/
│   └── shared-proto/              # OpenAPI spec + generated TypeScript client
│       └── README.md
│
├── docker-compose.yml             # Orchestrates both services
├── .env.example                   # Template for environment variables
├── .gitignore
└── README.md                      # ← You are here
```

---

## Prerequisites

Ensure you have the following installed on your machine:

| Tool             | Version   | Purpose                         | Install Link                                            |
| ---------------- | --------- | ------------------------------- | ------------------------------------------------------- |
| **Docker**       | ≥ 24.x    | Container runtime               | [docker.com](https://docs.docker.com/get-docker/)       |
| **Docker Compose** | ≥ 2.x  | Multi-container orchestration   | Bundled with Docker Desktop                             |
| **Node.js**      | ≥ 20.x    | Gateway local dev               | [nodejs.org](https://nodejs.org/)                       |
| **npm**          | ≥ 10.x    | Node package manager            | Bundled with Node.js                                    |
| **Python**       | ≥ 3.12    | AI Core local dev               | [python.org](https://www.python.org/downloads/)         |
| **Git**          | ≥ 2.x     | Version control                 | [git-scm.com](https://git-scm.com/)                    |

> **Note**: For Docker-only development, you only need **Docker** and **Docker Compose**. Node.js and Python are only required if you want to run services directly on your host machine.

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/ElixirBS/Lixi-API.git
cd Lixi-API
```

### 2. Environment Setup

Copy the example environment file and adjust values as needed:

```bash
# Linux / macOS
cp .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env
```

Default `.env` values:

```env
APP_ENV=dev
AI_CORE_URL=http://ai-core:8000
```

> **Important**: The `AI_CORE_URL=http://ai-core:8000` uses the Docker service name. If running locally without Docker, change this to `http://localhost:8000`.

---

### 3. Running with Docker (Recommended)

This is the fastest way to get both services up and running.

#### Build and start all services

```bash
docker compose up --build
```

#### Run in detached mode (background)

```bash
docker compose up --build -d
```

#### View logs

```bash
# All services
docker compose logs -f

# Gateway only
docker compose logs -f gateway

# AI Core only
docker compose logs -f ai-core
```

#### Stop all services

```bash
docker compose down
```

#### Rebuild a single service

```bash
docker compose up --build gateway
docker compose up --build ai-core
```

#### Remove containers, networks, and volumes (clean slate)

```bash
docker compose down -v --rmi local
```

Once running, the services are available at:

| Service      | URL                          | Description                |
| ------------ | ---------------------------- | -------------------------- |
| **Gateway**  | http://localhost:3000         | Public-facing API          |
| **AI Core**  | http://localhost:8000         | Internal AI service        |
| Gateway Docs | http://localhost:3000/docs    | Swagger UI (Gateway)       |
| AI Core Docs | http://localhost:8000/docs    | Swagger UI (AI Core)       |
| AI Core ReDoc| http://localhost:8000/redoc   | ReDoc (AI Core)            |
| OpenAPI Spec | http://localhost:8000/openapi.json | Raw OpenAPI JSON      |

---

### 4. Running Services Locally (Without Docker)

Use this approach when you need faster iteration (hot-reload, debugging, breakpoints, etc.).

#### A) AI Core (FastAPI / Python)

```bash
# Navigate to the ai-core directory
cd apps/ai-core

# Create a virtual environment
python -m venv .venv

# Activate virtual environment
# Linux / macOS:
source .venv/bin/activate
# Windows (PowerShell):
.\.venv\Scripts\Activate.ps1
# Windows (CMD):
.\.venv\Scripts\activate.bat

# Install dependencies
pip install -r requirements.txt

# Start the dev server with hot-reload
uvicorn app.main:create_app --factory --host 0.0.0.0 --port 8000 --reload
```

AI Core will be running at `http://localhost:8000`.

#### B) Gateway (NestJS / TypeScript)

Open a **new terminal** and run:

```bash
# Navigate to the gateway directory
cd apps/gateway

# Install dependencies
npm install

# Start in development mode (with watch/hot-reload)
npm run start:dev
```

> **Important**: When running locally, set the environment variable so gateway can reach ai-core:
>
> ```bash
> # Linux / macOS
> export AI_CORE_URL=http://localhost:8000
>
> # Windows (PowerShell)
> $env:AI_CORE_URL = "http://localhost:8000"
>
> # Windows (CMD)
> set AI_CORE_URL=http://localhost:8000
> ```

Gateway will be running at `http://localhost:3000`.

---

## Available Commands Reference

### Docker Commands

| Command                                  | Description                                      |
| ---------------------------------------- | ------------------------------------------------ |
| `docker compose up --build`              | Build images and start all services               |
| `docker compose up --build -d`           | Build and start in detached (background) mode     |
| `docker compose down`                    | Stop and remove containers                        |
| `docker compose down -v --rmi local`     | Stop, remove containers, volumes, and local images|
| `docker compose logs -f`                 | Stream logs from all services                     |
| `docker compose logs -f gateway`         | Stream gateway logs only                          |
| `docker compose logs -f ai-core`         | Stream ai-core logs only                          |
| `docker compose ps`                      | List running containers and their status          |
| `docker compose restart gateway`         | Restart the gateway service                       |
| `docker compose restart ai-core`         | Restart the ai-core service                       |
| `docker compose exec gateway sh`         | Open a shell inside the gateway container         |
| `docker compose exec ai-core bash`       | Open a shell inside the ai-core container         |
| `docker compose up --build ai-core`      | Rebuild and start only ai-core                    |
| `docker compose up --build gateway`      | Rebuild and start only gateway                    |

### Gateway Commands (run from `apps/gateway/`)

| Command                | Description                                         |
| ---------------------- | --------------------------------------------------- |
| `npm install`          | Install all dependencies                            |
| `npm run build`        | Compile TypeScript to JavaScript (outputs to `dist/`)|
| `npm run start`        | Start the app (no watch)                            |
| `npm run start:dev`    | Start with file-watching (hot-reload for dev)       |
| `npm run start:prod`   | Start the production build from `dist/main.js`      |

### AI Core Commands (run from `apps/ai-core/`)

| Command                                                                   | Description                              |
| ------------------------------------------------------------------------- | ---------------------------------------- |
| `pip install -r requirements.txt`                                         | Install Python dependencies              |
| `uvicorn app.main:create_app --factory --host 0.0.0.0 --port 8000 --reload` | Start dev server with hot-reload      |
| `uvicorn app.main:app --host 0.0.0.0 --port 8000`                        | Start without factory (convenience)      |
| `python -m pytest`                                                        | Run tests (when tests are added)         |

---

## API Endpoints

### Gateway (port 3000)

| Method | Endpoint      | Description                            | Request Body                          | Response                                     |
| ------ | ------------- | -------------------------------------- | ------------------------------------- | -------------------------------------------- |
| `GET`  | `/v1/health`  | Liveness check                         | —                                     | `{ "status": "ok", "service": "gateway" }`   |
| `POST` | `/v1/chat`    | Send a message (proxied to ai-core)    | `{ "message": "what is HROpal?" }`   | `{ "reply": "HROpal is our enterprise HR and payroll platform…", "source": "ai-core" }` |
| `POST` | `/v1/teams`   | Microsoft Teams bot endpoint           | Teams Activity payload                | `{ "type": "message", "text": "…" }`         |

### AI Core (port 8000)

| Method | Endpoint      | Description                            | Request Body                          | Response                                     |
| ------ | ------------- | -------------------------------------- | ------------------------------------- | -------------------------------------------- |
| `GET`  | `/v1/health`  | Liveness check                         | —                                     | `{ "status": "ok", "service": "ai-core" }`  |
| `POST` | `/v1/chat`    | Chat with Lixi (LLM-backed)            | `{ "message": "what is HROpal?" }`   | `{ "reply": "HROpal is our enterprise HR and payroll platform…" }` |
| `POST` | `/v1/teams`   | Teams message → Lixi reply             | `{ "message": "…", "conversation_id": "conv-1", "user_id": "u-1" }` | `{ "reply": "…", "conversation_id": "conv-1" }` |

### Smoke Test

```bash
# Health checks
curl -s http://localhost:3000/v1/health
curl -s http://localhost:8000/v1/health

# Chat via Gateway (end-to-end, gateway → ai-core)
curl -s -X POST http://localhost:3000/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "hello"}'

# Chat directly to AI Core
curl -s -X POST http://localhost:8000/v1/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "hello"}'
```

PowerShell equivalent:

```powershell
# Health checks
Invoke-RestMethod -Uri http://localhost:3000/v1/health
Invoke-RestMethod -Uri http://localhost:8000/v1/health

# Chat via Gateway
Invoke-RestMethod -Uri http://localhost:3000/v1/chat `
  -Method POST `
  -ContentType "application/json" `
  -Body '{"message": "hello"}'
```

---

## Swagger / API Documentation

Both services auto-generate interactive API docs:

| Service    | Swagger UI                        | ReDoc                            | OpenAPI JSON                            |
| ---------- | --------------------------------- | -------------------------------- | --------------------------------------- |
| Gateway    | http://localhost:3000/docs        | —                                | —                                       |
| AI Core    | http://localhost:8000/docs        | http://localhost:8000/redoc      | http://localhost:8000/openapi.json      |

---

## Lixi Persona & Product Knowledge

The bot answers as **Lixi**, Elixir Global's enterprise AI agent. Its system prompt is
composed at startup from two Markdown files — no code change needed to edit copy:

| File                                       | Contents                                                          |
| ------------------------------------------ | ----------------------------------------------------------------- |
| `apps/ai-core/app/prompts/persona.md`      | Who Lixi is, tone, grounding rules, out-of-scope topics           |
| `apps/ai-core/app/prompts/products.md`     | Static Elixir Global product knowledge (HROpal, Elixir Books, Elixir POS) |

`apps/ai-core/app/services/persona.py` reads both and composes them into one system
prompt, cached for the life of the process. `generate_reply()` in
`app/services/llm.py` uses it for **both** `/v1/chat` and `/v1/teams`.

### Editing what Lixi knows

1. Edit `persona.md` (behaviour) or `products.md` (product facts).
2. Restart ai-core — `docker compose restart ai-core`, or let `uvicorn --reload` pick it up.
3. Re-ask. The prompt is cached per process, so a restart is required.

> **Grounding**: `persona.md` instructs Lixi to answer Elixir product questions *only*
> from `products.md`, and to say it doesn't know rather than invent features, pricing,
> or client names. If you add products, add them to `products.md` — don't rely on the
> model's own knowledge.

### Overriding the prompt entirely

Set `OPENROUTER_SYSTEM_PROMPT` to replace persona **and** product knowledge in one shot.
Intended for experiments only; the committed Markdown is the real source of truth.

> **Note**: `products.md` documents 3 of 11 proprietary products. This is a static
> snapshot — it will need retrieval (vectors) rather than a bigger prompt as the
> portfolio grows.

---

## Shared Proto — Contract Management

The `packages/shared-proto/` directory is the single source of truth for the gateway ↔ ai-core API contract.

### What lives here

- `openapi.json` — Dumped from ai-core at build time (`GET /openapi.json`)
- `client/` — TypeScript client generated from the spec, consumed by the gateway

### Regenerating the Client

When ai-core's API changes, regenerate the client:

```bash
# 1. Make sure ai-core is running
docker compose up -d ai-core

# 2. Dump the updated OpenAPI spec
curl -s http://localhost:8000/openapi.json > packages/shared-proto/openapi.json

# 3. Generate the TypeScript client
npx openapi-typescript-codegen \
  --input  packages/shared-proto/openapi.json \
  --output packages/shared-proto/client \
  --client fetch \
  --useOptions
```

> **Rule**: If gateway needs to call ai-core, add the endpoint in ai-core first, regenerate the client, then use it in gateway. Never the other way around.

---

## Development Workflow

### Adding a New AI Endpoint (e.g., `/v1/summarize`)

1. **Define the schema** in `apps/ai-core/app/schemas/`:
   ```python
   # apps/ai-core/app/schemas/summarize.py
   from pydantic import BaseModel, Field

   class SummarizeRequest(BaseModel):
       text: str = Field(..., min_length=1, max_length=10000)

   class SummarizeResponse(BaseModel):
       summary: str
   ```

2. **Create the router** in `apps/ai-core/app/routers/`:
   ```python
   # apps/ai-core/app/routers/summarize.py
   from fastapi import APIRouter
   from app.schemas.summarize import SummarizeRequest, SummarizeResponse

   router = APIRouter()

   @router.post("/summarize", response_model=SummarizeResponse)
   def summarize(req: SummarizeRequest) -> SummarizeResponse:
       return SummarizeResponse(summary="...")
   ```

3. **Register the router** in `apps/ai-core/app/main.py`:
   ```python
   from app.routers import chat, health, summarize

   app.include_router(summarize.router, prefix="/v1", tags=["summarize"])
   ```

4. **Regenerate the shared client** (see [Shared Proto](#shared-proto--contract-management) section above).

5. **Use the generated client in gateway** — import from `@platform/shared-proto` instead of hand-writing HTTP calls.

### Iterating on the Gateway

1. Navigate to `apps/gateway/`
2. Run `npm run start:dev` for hot-reload
3. Add new modules using NestJS conventions:
   - Create `<feature>/` folder under `src/`
   - Add `<feature>.module.ts`, `<feature>.controller.ts`, `<feature>.service.ts`
   - Import the module in `app.module.ts`

---

## Ground Rules

1. **Gateway never imports an LLM SDK.** If you feel the urge, the request belongs in ai-core.
2. **Gateway talks to ai-core only through the generated client** in `packages/shared-proto`. No hand-written `fetch` / `axios` calls to ai-core (the current `chat.service.ts` is a temporary exception being replaced).
3. **ai-core owns the contract.** Change a schema there, regenerate the client, gateway picks it up.

---

## Troubleshooting

### Common Issues

| Problem                                  | Solution                                                                                      |
| ---------------------------------------- | --------------------------------------------------------------------------------------------- |
| `ai-core unreachable` from gateway       | Ensure ai-core is healthy: `docker compose ps`. Check `AI_CORE_URL` env var.                  |
| Port already in use (3000 or 8000)       | Stop the conflicting process or change the port in `docker-compose.yml`.                      |
| Docker build fails on `npm install`      | Delete `node_modules/` and `package-lock.json`, then rebuild: `docker compose build --no-cache`|
| Python dependency conflict               | Delete `.venv/` and recreate: `python -m venv .venv && pip install -r requirements.txt`       |
| Gateway returns 500 on `/v1/chat`        | Check ai-core logs: `docker compose logs ai-core`. The ai-core healthcheck may not have passed yet. |
| Swagger UI not loading                   | Ensure the service is fully started. Gateway Swagger is at `/docs`, not `/swagger`.           |

### Useful Debug Commands

```bash
# Check container status and health
docker compose ps

# Follow all logs in real-time
docker compose logs -f

# Inspect a container
docker inspect ai-core
docker inspect gateway

# Check if ai-core is healthy before gateway starts
docker compose up -d ai-core
docker compose exec ai-core python -c "import urllib.request; print(urllib.request.urlopen('http://localhost:8000/v1/health').read())"

# Rebuild from scratch (nuclear option)
docker compose down -v --rmi local
docker compose up --build
```
