from fastapi import APIRouter, File, Form, UploadFile, Query
from . import database as db
from .schemas import MealPlanRequest
from .services import assistant, cooking, freshness, hygiene, insights, mealplan, recognition
from .utils import guard, read_upload

router = APIRouter()


@router.post("/recognize")
async def recognize(image: UploadFile = File(...), note: str = Form("")):
    """Objectives 2 + 3: food recognition and nutrition analysis."""
    data, mime = await read_upload(image, "image/")
    result = await guard(recognition.run, data, mime, note)
    db.save_analysis("nutrition", result["dish_name"], result)
    return result


@router.post("/freshness")
async def check_freshness(image: UploadFile = File(...)):
    """Objective 4: Fresh / Moderately Fresh / Spoiled."""
    data, mime = await read_upload(image, "image/")
    result = await guard(freshness.run, data, mime)
    db.save_analysis("freshness", f"{result['item']}: {result['status']}", result)
    return result


@router.post("/hygiene")
async def check_hygiene(video: UploadFile = File(...)):
    """Objective 5: kitchen video hygiene audit."""
    data, mime = await read_upload(video, "video/")
    result = await guard(hygiene.run, data, mime)
    db.save_analysis("hygiene", f"Hygiene score {result['overall_score']}/100", result)
    return result


@router.post("/cook")
async def cook(request: str = Form(...), image: UploadFile | None = File(None)):
    """Objective 6: smart cooking assistance from text and/or an ingredient photo."""
    media = await read_upload(image, "image/") if image else None
    result = await guard(cooking.run, request, media)
    db.save_analysis("recipe", result["title"], result)
    return result


@router.post("/mealplan")
async def meal_plan(req: MealPlanRequest):
    """Objective 7: personalised meal plan. The profile is stored for next time."""
    profile = req.model_dump()
    db.save_profile(profile)
    result = await guard(mealplan.run, profile)
    db.save_analysis("mealplan", f"{req.days}-day plan for {req.goal}", result)
    return result


@router.get("/profile")
def profile():
    return db.get_profile() or MealPlanRequest().model_dump()


@router.post("/query")
async def query(question: str = Form(""), audio: UploadFile | None = File(None)):
    """Text or voice question about food (audio is understood natively by Gemini)."""
    media = await read_upload(audio, "audio/") if audio else None
    result = await guard(assistant.run, question, media)
    db.save_analysis("query", result["transcript"][:80], result)
    return result


@router.get("/insights")
async def get_insights(ai: bool = Query(False, description="Add an AI-written summary")):
    """Objective 10: dashboard numbers, alerts and optional AI recommendations."""
    stats = insights.compute()
    if ai and stats["totals"]:
        stats["ai_summary"] = await guard(insights.ai_summary, stats)
    return stats


@router.get("/history")
def history(kind: str | None = None, limit: int = 50):
    return db.list_analyses(kind, limit)
