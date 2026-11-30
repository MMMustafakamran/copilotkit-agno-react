#!/usr/bin/env bash
# CHANGED: starts the Agno-React harness on its own ports (never 3000/8000).
#   8181 quickstart agent (backend/main.py; doc: `uv run main.py`, port 8000 in main.py changed to 8181)
#   8182-8184 page agents (one AgentOS app per group, see the PAGE AGENTS block below)
#   3180 Next.js frontend; Copilot Runtime at /api/copilotkit
# The doc says `export OPENAI_API_KEY=...`; the key lives in backend/.env and is loaded with --env-file.
cd "$(dirname "$0")"
mkdir -p logs backend/tmp   # SqliteDb files of the page agents (db_file="tmp/...")
(cd backend && uv run --env-file .env main.py > ../logs/backend-8181.log 2>&1) &
# ── PAGE AGENTS: one line per group server (ports 8182-8184)
(cd backend && uv run --env-file .env uvicorn group_a:app --host 0.0.0.0 --port 8182 > ../logs/backend-8182.log 2>&1) &  # chat, look and feel, threads, frontend tools
(cd backend && uv run --env-file .env uvicorn group_b:app --host 0.0.0.0 --port 8183 > ../logs/backend-8183.log 2>&1) &  # generative UI
(cd backend && uv run --env-file .env uvicorn group_c:app --host 0.0.0.0 --port 8184 > ../logs/backend-8184.log 2>&1) &  # shared state, HITL, WebMCP, sub-agents
# ── END PAGE AGENTS
(cd frontend && npm run dev > ../logs/frontend-3180.log 2>&1) &
wait
