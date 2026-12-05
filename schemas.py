"""Pydantic models. They double as Gemini response schemas, so the model returns
validated, predictable JSON for every FoodVerse capability."""
from typing import Literal
from pydantic import BaseModel


class NutritionReport(BaseModel):
    dish_name: str
    food_items: list[str]
    ingredients: list[str]
    serving_size: str
    calories: int
    protein_g: float
    carbs_g: float
    fat_g: float
    fiber_g: float
    health_score: int  # 0-10
    allergens: list[str]
    summary: str
    healthier_swaps: list[str]


class FreshnessReport(BaseModel):
    item: str
    status: Literal["Fresh", "Moderately Fresh", "Spoiled"]
    confidence: float  # 0-1
    visual_signs: list[str]
    safe_to_eat: bool
    storage_advice: str


class HygieneCheck(BaseModel):
    name: str
    compliant: bool
    note: str


class HygieneReport(BaseModel):
    overall_score: int  # 0-100
    checks: list[HygieneCheck]
    violations: list[str]
    recommendations: list[str]
    summary: str


class Recipe(BaseModel):
    title: str
    servings: int
    prep_time_min: int
    cook_time_min: int
    ingredients: list[str]
    steps: list[str]
    tips: list[str]


class Meal(BaseModel):
    type: str
    name: str
    description: str
    calories: int


class PlanDay(BaseModel):
    day: str
    meals: list[Meal]
    total_calories: int


class MealPlan(BaseModel):
    days: list[PlanDay]
    shopping_list: list[str]
    notes: str


class Answer(BaseModel):
    transcript: str  # what the user asked (transcribed if audio)
    answer: str


class MealPlanRequest(BaseModel):
    goal: str = "maintain weight"
    diet: str = "no restrictions"
    allergies: str = ""
    calories_target: int = 2000
    days: int = 3
    preferences: str = ""
