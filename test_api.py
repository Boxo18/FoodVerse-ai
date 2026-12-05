import os
import tempfile

os.environ["DB_PATH"] = os.path.join(tempfile.mkdtemp(), "test.db")

from fastapi.testclient import TestClient  # noqa: E402
from app.main import app  # noqa: E402


def test_health():
    with TestClient(app) as c:
        r = c.get("/health")
        assert r.status_code == 200 and r.json()["status"] == "ok"


def test_insights_empty():
    with TestClient(app) as c:
        r = c.get("/api/insights")
        assert r.status_code == 200 and r.json()["totals"] == {}


def test_rejects_wrong_file_type():
    with TestClient(app) as c:
        r = c.post("/api/recognize", files={"image": ("a.txt", b"hello", "text/plain")})
        assert r.status_code == 415
