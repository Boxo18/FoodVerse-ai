from ..gemini_client import generate_json
from ..schemas import FreshnessReport

PROMPT = """You are a food-safety inspector. Judge the freshness of the food in the image using colour,
texture, discoloration, mould, wilting, slime and surface patterns.
Classify as exactly one of: Fresh, Moderately Fresh, Spoiled.
List the specific visual signs you used, say whether it looks safe to eat, and give storage advice.
Be conservative: when unsure between two classes pick the less fresh one and lower the confidence.
This is a visual estimate only, not a lab test."""


def run(image: bytes, mime: str) -> dict:
    return generate_json(PROMPT, FreshnessReport, [(image, mime)])
