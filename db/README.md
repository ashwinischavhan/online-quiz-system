# Database — Online Quiz System

## Overview
PostgreSQL database hosted on **Neon** (serverless). Contains 7 tables for managing users, quizzes, questions, and results.

## Files

| File | Description |
|------|-------------|
| `schema.sql` | Complete schema — run for a clean setup |
| `migrations/001_initial_schema.sql` | First migration (transactional, idempotent) |
| `seed.sql` | Sample data for development/testing |

## How to Apply

### 1. Create a Neon Project
1. Go to [neon.tech](https://neon.tech) and create a new project
2. Copy the connection string from the dashboard

### 2. Run the Schema
**Option A — Neon SQL Editor:**
1. Open the SQL Editor in the Neon dashboard
2. Paste the contents of `migrations/001_initial_schema.sql`
3. Click **Run**

**Option B — psql CLI:**
```bash
psql "postgresql://user:pass@host/dbname?sslmode=require" -f migrations/001_initial_schema.sql
```

### 3. Seed Data (Development Only)
```bash
psql "postgresql://user:pass@host/dbname?sslmode=require" -f seed.sql
```

### 4. Verify
```sql
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public';
-- Should return: users, categories, quizzes, questions, options, quiz_attempts, attempt_answers
```

## Schema Diagram
See `PROJECT_TRACKER.md` or the implementation plan for the full ER diagram.

## Environment Variable
Store your Neon connection string as:
```
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
```
This will be used by the FastAPI backend in the next phase.
