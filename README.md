# HYPERION — Setup & Stage 01

HYPERION is a Docker-first, modular-monolith AI IT Operations platform built
incrementally through OpenCode stages. This repository contains:

- `frontend/hyperion-ui` — React + TypeScript + Vite
- `backend/hyperion-api` — Express + TypeScript (+ PostgreSQL)
- `intelligence/hyperion-engine` — Python + FastAPI

## Prerequisites

- Docker Compose (v2)
- Node.js and Python are only needed if you run services outside Docker.

## Quick start (Stage 01)

1. Copy the environment example and fill in required secrets:

   ```sh
   cp .env.example .env
   # edit .env — replace REPLACE_ME placeholders with real values
   ```

2. Start the stack:

   ```sh
   docker compose up -d
   ```

3. Verify services:

   ```sh
   docker compose ps
   curl -fsS http://localhost:5173/          # frontend HTML
   curl -fsS http://localhost:3000/health/live
   curl -fsS http://localhost:3000/health/ready
   docker compose exec -T hyperion-engine python -c \
     "import urllib.request; print(urllib.request.urlopen('http://localhost:8000/health/live').status)"
   ```

4. Stop the stack:

   ```sh
   docker compose down
   ```

## Architecture

- Frontend calls Express only (never Python, PostgreSQL, MCP or LLM directly).
- Express owns CRUD and database access; readiness checks PostgreSQL (`SELECT 1`).
- Python engine exposes liveness/readiness; readiness checks process/config only.
- Only UI (5173) and API (3000) ports are published; DB and engine are internal.
- Non-root containers; no Docker socket, no privileged mode.

## Stage sequence

See `HYPERION_DOCS/README.md` for the full stage list and acceptance criteria.
