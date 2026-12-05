from ..gemini_client import generate_json
from ..schemas import Answer

PROMPT = """You are FoodVerse, a food and nutrition assistant. Answer the user's question clearly and briefly.
If audio is attached, first transcribe it into "transcript", then answer it.
If the question is text, copy it into "transcript".
Stay on food, cooking, nutrition and food safety; for medical conditions suggest a doctor or dietitian.
Question text: {question}"""


def run(question: str, audio: tuple[bytes, str] | None = None) -> dict:
    return generate_json(PROMPT.format(question=question or "(see audio)"), Answer, [audio] if audio else None, temperature=0.4)
