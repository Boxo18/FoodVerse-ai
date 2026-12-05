"""Single entry point to Gemini (AI Studio key or Vertex AI)."""
import json
from google import genai
from google.genai import types
from .config import settings

_client = None


def client():
    global _client
    if _client is None:
        if settings.use_vertex:
            _client = genai.Client(vertexai=True, project=settings.gcp_project, location=settings.gcp_location)
        else:
            _client = genai.Client(api_key=settings.gemini_api_key)
    return _client


def generate_json(prompt: str, schema, media: list[tuple[bytes, str]] | None = None, temperature: float = 0.2) -> dict:
    """Send text (+ optional image/video/audio bytes) and get schema-validated JSON back."""
    parts = [types.Part.from_bytes(data=b, mime_type=m) for b, m in (media or [])]
    parts.append(prompt)
    resp = client().models.generate_content(
        model=settings.model,
        contents=parts,
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            response_schema=schema,
            temperature=temperature,
        ),
    )
    return json.loads(resp.text)


def generate_text(prompt: str, temperature: float = 0.4) -> str:
    resp = client().models.generate_content(
        model=settings.model, contents=prompt, config=types.GenerateContentConfig(temperature=temperature)
    )
    return resp.text
