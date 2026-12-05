import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    gemini_api_key = os.getenv("GEMINI_API_KEY", "")
    use_vertex = os.getenv("USE_VERTEX", "false").lower() == "true"
    gcp_project = os.getenv("GCP_PROJECT", "")
    gcp_location = os.getenv("GCP_LOCATION", "us-central1")
    model = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    db_path = os.getenv("DB_PATH", "foodverse.db")
    cors_origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")]
    max_upload_mb = int(os.getenv("MAX_UPLOAD_MB", "20"))


settings = Settings()
