"""Turns stored analyses into dashboard numbers, alerts and an optional AI summary."""
import json
from .. import database as db
from ..gemini_client import generate_text


def compute() -> dict:
    rows = db.list_analyses(limit=500)
    by_kind: dict[str, list[dict]] = {}
    for r in rows:
        by_kind.setdefault(r["kind"], []).append(r)

    nutrition = [r["payload"] for r in by_kind.get("nutrition", [])]
    fresh = [r["payload"] for r in by_kind.get("freshness", [])]
    hygiene = [r["payload"] for r in by_kind.get("hygiene", [])]

    def avg(xs):
        return round(sum(xs) / len(xs), 1) if xs else None

    freshness_counts = {"Fresh": 0, "Moderately Fresh": 0, "Spoiled": 0}
    for f in fresh:
        freshness_counts[f["status"]] = freshness_counts.get(f["status"], 0) + 1

    alerts = [f"Spoiled food detected: {f['item']}" for f in fresh if f["status"] == "Spoiled"]
    for h in hygiene:
        if h["overall_score"] < 70:
            alerts.append(f"Low hygiene score ({h['overall_score']}/100): {', '.join(h['violations'][:2]) or 'see report'}")
    low = [n["dish_name"] for n in nutrition if n["health_score"] <= 3]
    if low:
        alerts.append(f"Low health score meals: {', '.join(low[:3])}")

    return {
        "totals": {k: len(v) for k, v in by_kind.items()},
        "nutrition": {
            "avg_calories": avg([n["calories"] for n in nutrition]),
            "avg_protein_g": avg([n["protein_g"] for n in nutrition]),
            "avg_carbs_g": avg([n["carbs_g"] for n in nutrition]),
            "avg_fat_g": avg([n["fat_g"] for n in nutrition]),
            "avg_health_score": avg([n["health_score"] for n in nutrition]),
        },
        "freshness_counts": freshness_counts,
        "avg_hygiene_score": avg([h["overall_score"] for h in hygiene]),
        "alerts": alerts,
        "recent": [{"kind": r["kind"], "summary": r["summary"], "created_at": r["created_at"]} for r in rows[:10]],
    }


def ai_summary(stats: dict) -> str:
    prompt = (
        "Write a short, friendly dashboard summary (max 5 sentences) with 2 actionable recommendations "
        "based on these food-tracking stats. Do not invent numbers.\n" + json.dumps(stats)
    )
    return generate_text(prompt)
