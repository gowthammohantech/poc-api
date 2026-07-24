"""Lixi's identity + static product knowledge, loaded from app/prompts/*.md.

Copy lives in Markdown so it can be edited without touching Python. Files are
read once per process (uvicorn --reload picks up edits on restart).

TODO: this stuffs the whole knowledge base into every request. Fine at three
products; once the rest of the portfolio lands, swap for retrieval.
"""

from functools import lru_cache
from pathlib import Path

_PROMPTS_DIR = Path(__file__).resolve().parent.parent / "prompts"


def _read(name: str) -> str:
    return (_PROMPTS_DIR / name).read_text(encoding="utf-8").strip()


@lru_cache(maxsize=1)
def build_system_prompt() -> str:
    """Persona + product knowledge, composed once per process."""
    return (
        f"{_read('persona.md')}\n\n"
        "--- BEGIN PRODUCT KNOWLEDGE (static snapshot; the only source of truth "
        "for Elixir Global product questions) ---\n\n"
        f"{_read('products.md')}\n\n"
        "--- END PRODUCT KNOWLEDGE ---"
    )
