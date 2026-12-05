from ..gemini_client import generate_json
from ..schemas import NutritionReport

PROMPT = """You are a nutrition analyst. Look at the food photo and:
1. Identify the dish and every visible food item.
2. Estimate ingredients, a realistic serving size, and macros for the portion shown.
3. Give a health_score from 0 (very unhealthy) to 10 (very healthy).
4. List likely allergens and 2-3 practical healthier swaps.
All numbers are estimates. If the image is not food, set dish_name to "Not food" and zero the numbers.
{note}"""


def run(image: bytes, mime: str, note: str = "") -> dict:
    extra = f"User note: {note}" if note else ""
    return generate_json(PROMPT.format(note=extra), NutritionReport, [(image, mime)])
