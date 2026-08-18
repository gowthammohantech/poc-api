"""Lixi's identity + static product knowledge, loaded from app/prompts/*.md.

Copy lives in Markdown so it can be edited without touching Python. persona.md
is the identity; every other .md in the directory is knowledge and gets appended
in filename order — drop a file in, no Python change needed. Files are read once
per process (uvicorn --reload picks up edits on restart).

TODO: this stuffs the whole knowledge base into every request. Fine at three
products; once the rest of the portfolio lands, swap for retrieval.
"""

from functools import lru_cache
from pathlib import Path

_PROMPTS_DIR = Path(__file__).resolve().parent.parent / "prompts"

# persona.md is the identity, not knowledge — it is composed separately.
_PERSONA_FILE = "persona.md"


def _read(name: str) -> str:
    return (_PROMPTS_DIR / name).read_text(encoding="utf-8").strip()


def _read_knowledge() -> str:
    """Every .md except the persona, in filename order.

    Prefix files to control ordering (e.g. 10-products.md, 20-services.md).
    """
    files = sorted(
        path for path in _PROMPTS_DIR.glob("*.md") if path.name != _PERSONA_FILE
    )
    return "\n\n".join(path.read_text(encoding="utf-8").strip() for path in files)


@lru_cache(maxsize=1)
def build_system_prompt() -> str:
    """Persona + product knowledge, composed once per process."""
    return (
        f"{_read(_PERSONA_FILE)}\n\n"
        "--- BEGIN PRODUCT KNOWLEDGE (static snapshot; the only source of truth "
        "for Elixir Global product questions) ---\n\n"
        f"{_read_knowledge()}\n\n"
        "--- END PRODUCT KNOWLEDGE ---"
    )
