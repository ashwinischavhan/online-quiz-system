---
name: Backend (FastAPI on Render)
description: How to work with the FastAPI backend for the Online Quiz System
---

# Backend — FastAPI on Render

## Overview
The backend is a **FastAPI** (Python) application deployed to **Render**. It serves as the API layer between the Next.js frontend and the Neon PostgreSQL database.

## Folder Structure
```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py             # FastAPI app entry point
│   ├── config.py           # Settings & env vars
│   ├── database.py         # DB connection setup
│   ├── models/             # SQLAlchemy / Pydantic models
│   ├── routers/            # API route modules
│   ├── schemas/            # Request/response schemas
│   └── services/           # Business logic
├── requirements.txt        # Python dependencies
├── Procfile                # Render start command
├── .env.example            # Environment variable template
└── README.md
```

## Key Conventions
1. **Entry point**: `backend/app/main.py` — creates the FastAPI app instance.
2. **Routers**: One file per resource (e.g., `routers/quizzes.py`, `routers/users.py`).
3. **Models vs Schemas**: SQLAlchemy models in `models/`, Pydantic schemas in `schemas/`.
4. **Environment variables**: Use `python-dotenv` or Pydantic `BaseSettings`. Never hardcode secrets.
5. **CORS**: Must be configured to allow requests from the Vercel frontend domain.

## Render Deployment
- **Build command**: `pip install -r requirements.txt`
- **Start command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- Set environment variables in Render dashboard (DATABASE_URL, SECRET_KEY, etc.)

## Workflow
1. Initialize the project with `requirements.txt`
2. Create `app/main.py` with FastAPI instance and CORS
3. Set up database connection in `app/database.py`
4. Define models → routers → schemas → services
5. Test locally with `uvicorn app.main:app --reload`
6. Deploy to Render
