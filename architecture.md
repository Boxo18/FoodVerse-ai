# Architecture

```mermaid
flowchart LR
    U[User: image / video / audio / text] --> FE[React Frontend - Vite]
    FE -->|REST + multipart| BE[FastAPI Backend]
    BE --> SVC[Service modules<br/>recognition · freshness · hygiene · cooking · mealplan · assistant · insights]
    SVC -->|google-genai SDK| G[Gemini on Vertex AI / AI Studio<br/>Vision + Audio + LLM]
    BE <--> DB[(SQLite<br/>history + profile)]
    G --> SVC
    SVC --> BE --> FE
```

## Request flow
1. The React app sends a photo, video, audio clip or text to a `/api/*` endpoint.
2. FastAPI validates file type and size (`utils.read_upload`).
3. The matching service builds a task-specific prompt and calls Gemini with the media attached.
4. Gemini returns JSON constrained by a Pydantic schema (`schemas.py`), so the UI never parses free text.
5. The result is stored in SQLite and returned. `/api/insights` aggregates the history into dashboards and alerts.

## Mapping to the project objectives
| # | Objective | Where it lives |
|---|-----------|----------------|
| 1 | Multimodal platform | Gemini handles image, video, audio and text through one client (`gemini_client.py`) |
| 2 | Food recognition | `services/recognition.py`, `POST /api/recognize` |
| 3 | Nutrition analysis | Same endpoint: calories, protein, carbs, fats, fiber, health score |
| 4 | Freshness detection | `services/freshness.py`, `POST /api/freshness` |
| 5 | Restaurant hygiene | `services/hygiene.py`, `POST /api/hygiene` (video) |
| 6 | Smart cooking | `services/cooking.py`, `POST /api/cook` |
| 7 | Personalised meal plans | `services/mealplan.py`, `POST /api/mealplan`, profile saved in SQLite |
| 8 | Multimodal AI integration | Vision (photos/video), audio (voice questions), LLM reasoning (all services) |
| 9 | Full-stack architecture | React frontend, FastAPI backend, one service module per capability |
| 10 | Actionable insights | `services/insights.py`, `GET /api/insights`, dashboard page |
