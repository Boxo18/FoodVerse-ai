# FoodVerse AI: Multimodal Food Intelligence Agent

A full-stack GenAI platform that analyzes food through **images, video, audio and text** using **Gemini on Google Cloud (Vertex AI / AI Studio)**. Built for the *Generative AI with Google Cloud* micro-project.

## Features
- **Food recognition and nutrition analysis:** dish, ingredients, calories, protein, carbs, fat, fiber, health score, allergens, healthier swaps
- **Freshness detection:** Fresh, Moderately Fresh or Spoiled, with the visual signs behind the verdict
- **Restaurant hygiene monitoring:** kitchen video checked for gloves, hair-caps, food handling and cleanliness
- **Smart cooking assistant:** recipes from a text request or an ingredient photo
- **Personalised meal plans:** goal, diet, allergies and calorie target; profile is remembered
- **Voice and text Q&A:** ask by typing or recording your voice
- **Insights dashboard:** history, averages, freshness chart, alerts and an AI-written summary

## Tech stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite |
| Backend | FastAPI (Python 3.11), Pydantic |
| AI | Gemini 2.5 Flash via `google-genai` (AI Studio key or Vertex AI) |
| Storage | SQLite |
| Deployment | Docker, Google Cloud Run |

See [docs/architecture.md](docs/architecture.md) for the diagram and objective mapping, and [docs/prompt-design.md](docs/prompt-design.md) for prompt choices.

## Project structure
```
foodverse-ai/
├── backend/
│   ├── app/
│   │   ├── main.py            # FastAPI app, CORS, startup
│   │   ├── routes.py          # REST endpoints
│   │   ├── schemas.py         # Pydantic models = Gemini response schemas
│   │   ├── gemini_client.py   # Gemini / Vertex AI wrapper
│   │   ├── database.py        # SQLite history + profile
│   │   ├── utils.py           # upload validation, error guard
│   │   └── services/          # one module per capability
│   ├── tests/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   └── src/ (App, api.js, pages/, components/, styles.css)
├── docs/
└── README.md
```

## Run locally

### 1. Get Gemini access
- **Fastest:** create a free API key in [Google AI Studio](https://aistudio.google.com/apikey).
- **Vertex AI:** enable the Vertex AI API on your Google Cloud project, run `gcloud auth application-default login`, and set `USE_VERTEX=true`, `GCP_PROJECT`, `GCP_LOCATION` in `.env`.

### 2. Backend
```bash
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env                              # then add your key
uvicorn app.main:app --reload --port 8000
```
API docs open at http://localhost:8000/docs

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open http://localhost:5173

### 4. Tests
```bash
cd backend && pytest
```

## API
| Method | Endpoint | Input | Purpose |
|--------|----------|-------|---------|
| POST | `/api/recognize` | image, note | Dish recognition + nutrition |
| POST | `/api/freshness` | image | Freshness classification |
| POST | `/api/hygiene` | video | Kitchen hygiene audit |
| POST | `/api/cook` | request text, optional image | Recipe |
| POST | `/api/mealplan` | JSON profile | Meal plan + shopping list |
| POST | `/api/query` | text and/or audio | Food Q&A |
| GET | `/api/insights?ai=true` | none | Dashboard stats and alerts |
| GET | `/api/history` | none | Stored analyses |
| GET | `/health` | none | Health check |

## Deploy on Google Cloud Run
```bash
cd backend
gcloud run deploy foodverse-api --source . --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your-key,CORS_ORIGINS=https://your-frontend-url
```
Host the frontend (`npm run build`, then upload `dist/`) on Firebase Hosting, Netlify or Cloud Storage, with `VITE_API_URL` set to the Cloud Run URL. For production, keep the key in Secret Manager and use Cloud SQL or Firestore instead of SQLite, since Cloud Run's disk is not persistent.

## Screenshots
Add screenshots to `docs/screenshots/` and link them here:
`![Analyze](docs/screenshots/analyze.png)`

## Limitations
- Nutrition values, freshness and hygiene results are **AI estimates** from visual input, not lab or official inspection results.
- Meal plans are general guidance, not medical advice.
- Long videos increase latency and cost; keep clips under 30 seconds.

## Push to GitHub
```bash
cd foodverse-ai
git init
git add .
git commit -m "Initial commit: FoodVerse AI multimodal food intelligence agent"
git branch -M main
git remote add origin https://github.com/<your-username>/foodverse-ai.git
git push -u origin main
```
Never commit `.env`; it is already in `.gitignore`.

## License
MIT
