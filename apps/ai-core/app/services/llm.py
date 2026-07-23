"""LLM helper — OpenAI SDK pointed at OpenRouter (OpenAI-compatible API).

Kept small and reusable so routers stay thin. Stateless single-shot for now;
conversation memory / tools can be layered on later.
"""

import os

from openai import OpenAI

_DEFAULT_SYSTEM_PROMPT = (
    "You are a helpful assistant for Microsoft Teams. Be concise and friendly."
)

# Built lazily on first use so importing this module never fails when the API
# key is absent (e.g. local dev without OpenRouter configured).
_client: OpenAI | None = None


def _get_client() -> OpenAI:
    global _client
    if _client is None:
        api_key = os.environ.get("OPENROUTER_API_KEY")
        if not api_key:
            raise RuntimeError("OPENROUTER_API_KEY is not set")
        base_url = os.environ.get("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")
        _client = OpenAI(
            base_url=base_url,
            api_key=api_key,
            # Optional OpenRouter ranking headers.
            default_headers={
                "HTTP-Referer": os.environ.get("OPENROUTER_SITE_URL", "https://lixi-api.local"),
                "X-Title": os.environ.get("OPENROUTER_APP_TITLE", "Lixi-API Teams Bot"),
            },
        )
    return _client


def generate_reply(message: str) -> str:
    """Return an LLM completion for a single user message."""
    model = os.environ.get("OPENROUTER_MODEL", "openai/gpt-4o-mini")
    system_prompt = os.environ.get("OPENROUTER_SYSTEM_PROMPT", _DEFAULT_SYSTEM_PROMPT)

    resp = _get_client().chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": message},
        ],
    )
    return (resp.choices[0].message.content or "").strip()
