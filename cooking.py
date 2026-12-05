from ..gemini_client import generate_json
from ..schemas import Recipe

PROMPT = """You are a friendly chef. Create a practical recipe for: "{request}".
Respect any dietary needs mentioned. If an image of ingredients or a dish is provided, base the recipe on it.
Give a precise ingredient list with quantities, clear numbered-style steps, timings and 2-3 tips."""


def run(request: str, image: tuple[bytes, str] | None = None) -> dict:
    return generate_json(PROMPT.format(request=request), Recipe, [image] if image else None, temperature=0.6)
