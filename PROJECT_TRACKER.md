# Online Quiz System — Project Tracker

> **Tech Stack**: Next.js (Vercel) · FastAPI (Render) · PostgreSQL (Neon)
> **Started**: 2026-03-23

---

## Architecture Overview

| Layer      | Technology   | Hosting  | Folder       |
|------------|-------------|----------|--------------|
| Frontend   | Next.js (HTML/CSS where possible) | Vercel   | `frontend/`  |
| Backend    | FastAPI (Python) | Render   | `backend/`   |
| Database   | PostgreSQL   | Neon     | `db/`        |

---

## Step-by-Step Progress

### Phase 0 — Project Setup ✅
| # | Step | Status | Date |
|---|------|--------|------|
| 1 | Define tech stack & hosting targets | ✅ Done | 2026-03-23 |
| 2 | Create project folders (`db/`, `backend/`, `frontend/`) | ✅ Done | 2026-03-23 |
| 3 | Create project tracker document | ✅ Done | 2026-03-23 |
| 4 | Create skill files for each section | ✅ Done | 2026-03-23 |

### Phase 1 — Database (Neon PostgreSQL) ✅
| # | Step | Status | Date |
|---|------|--------|------|
| 1 | Design ER diagram / schema | ✅ Done | 2026-03-23 |
| 2 | Write SQL migration scripts | ✅ Done | 2026-03-23 |
| 3 | Create seed data | ✅ Done | 2026-03-23 |
| 4 | Connect to Neon and apply schema | ✅ Done | 2026-03-23 |

### Phase 2 — Backend (FastAPI on Render)
| # | Step | Status | Date |
|---|------|--------|------|
| 1 | Initialize FastAPI project | ⬜ Pending | — |
| 2 | Define API routes & models | ⬜ Pending | — |
| 3 | Implement CRUD endpoints | ⬜ Pending | — |
| 4 | Add authentication | ⬜ Pending | — |
| 5 | Deploy to Render | ⬜ Pending | — |

### Phase 3 — Frontend (Next.js on Vercel)
| # | Step | Status | Date |
|---|------|--------|------|
| 1 | Initialize Next.js project | ✅ Done | 2026-03-25 |
| 2 | Build pages with HTML/CSS | ⬜ Pending | — |
| 3 | Connect to backend API | ⬜ Pending | — |
| 4 | Add quiz-taking UI | ⬜ Pending | — |
| 5 | Deploy to Vercel | ⬜ Pending | — |

---

## Decisions & Notes

- **Frontend**: Use plain HTML/CSS wherever possible within Next.js to keep things simple and lightweight.
- **Database folder**: Will hold SQL schema files, seed data, and migration scripts.
- **Skills**: Separate skill files created under `.agent/skills/` for each section (db, backend, frontend) to guide future development.
