from ..gemini_client import generate_json
from ..schemas import MealPlan

PROMPT = """You are a registered-dietitian-style assistant. Build a {days}-day meal plan.
Goal: {goal}. Diet: {diet}. Allergies to avoid completely: {allergies}. Daily calorie target: {calories_target} kcal.
Preferences: {preferences}.
Each day needs breakfast, lunch, dinner and one snack with calories that add up close to the target.
Finish with a combined shopping list and short notes. This is general guidance, not medical advice."""


def run(profile: dict) -> dict:
    return generate_json(PROMPT.format(**profile), MealPlan, temperature=0.6)
