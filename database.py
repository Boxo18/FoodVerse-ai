"""SQLite storage for analysis history and the last-used diet profile."""
import json
import sqlite3
from contextlib import closing
from .config import settings


def _conn():
    c = sqlite3.connect(settings.db_path)
    c.row_factory = sqlite3.Row
    return c


def init_db():
    with closing(_conn()) as c:
        c.execute(
            """CREATE TABLE IF NOT EXISTS analyses(
                id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, summary TEXT,
                payload TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)"""
        )
        c.execute("CREATE TABLE IF NOT EXISTS profile(id INTEGER PRIMARY KEY CHECK (id = 1), data TEXT NOT NULL)")
        c.commit()


def save_analysis(kind: str, summary: str, payload: dict):
    with closing(_conn()) as c:
        c.execute("INSERT INTO analyses(kind, summary, payload) VALUES (?,?,?)", (kind, summary, json.dumps(payload)))
        c.commit()


def list_analyses(kind: str | None = None, limit: int = 100) -> list[dict]:
    q, args = "SELECT * FROM analyses", []
    if kind:
        q += " WHERE kind = ?"
        args.append(kind)
    q += " ORDER BY id DESC LIMIT ?"
    args.append(limit)
    with closing(_conn()) as c:
        rows = c.execute(q, args).fetchall()
    return [{**dict(r), "payload": json.loads(r["payload"])} for r in rows]


def save_profile(data: dict):
    with closing(_conn()) as c:
        c.execute("INSERT INTO profile(id, data) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data", (json.dumps(data),))
        c.commit()


def get_profile() -> dict | None:
    with closing(_conn()) as c:
        r = c.execute("SELECT data FROM profile WHERE id = 1").fetchone()
    return json.loads(r["data"]) if r else None
