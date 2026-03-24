---
name: Database (Neon PostgreSQL)
description: How to work with the Neon PostgreSQL database layer for the Online Quiz System
---

# Database — Neon PostgreSQL

## Overview
The database layer uses **Neon** (serverless PostgreSQL) to store all quiz system data including users, quizzes, questions, answers, and results.

## Folder Structure
```
db/
├── schema.sql          # Full database schema
├── migrations/         # Incremental migration scripts
├── seed.sql            # Sample/test data
└── README.md           # DB-specific documentation
```

## Key Conventions
1. **Schema files** go in `db/schema.sql` — this is the single source of truth for the full schema.
2. **Migrations** are numbered sequentially: `001_create_users.sql`, `002_create_quizzes.sql`, etc.
3. **Seed data** for development/testing goes in `db/seed.sql`.
4. All table and column names use **snake_case**.
5. Every table should have `id`, `created_at`, and `updated_at` columns.

## Neon Connection
- Neon provides a **connection string** in the format: `postgresql://user:password@host/dbname?sslmode=require`
- Store the connection string in environment variables, never in code.
- Use `psycopg2` or `asyncpg` in the backend to connect.

## Workflow
1. Design the schema → write `db/schema.sql`
2. Create migration scripts in `db/migrations/`
3. Apply to Neon via the Neon dashboard SQL editor or CLI
4. Seed test data with `db/seed.sql`
