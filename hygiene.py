from ..gemini_client import generate_json
from ..schemas import HygieneReport

PROMPT = """You are a restaurant hygiene auditor reviewing a short kitchen video.
Evaluate these checks and mark each compliant true/false with a one-line note citing what you saw:
- Glove usage
- Hair-cap / hair-net compliance
- Safe food handling (cross-contamination, bare-hand contact with ready-to-eat food)
- Surface and kitchen cleanliness
Give overall_score 0-100, list concrete violations and recommendations.
If something cannot be judged from the video, say so in the note instead of guessing."""


def run(video: bytes, mime: str) -> dict:
    return generate_json(PROMPT, HygieneReport, [(video, mime)])
