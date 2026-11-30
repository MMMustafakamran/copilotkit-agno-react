# Agno-React: CopilotKit docs QA (Agno, Python, React)

QA harness for https://docs.copilotkit.ai/agno. Every reachable doc page has a route in a real Next.js app with the doc's snippets pasted **verbatim**; every page that works as documented gets a clip of a reader following it. Defects are listed in [FINDINGS.md](FINDINGS.md). The only allowed edits are marked `CHANGED:`, `ADDED:` or `HARNESS`.

## Layout

```
backend/        Agno agents over AG-UI (AgentOS + AGUI): main.py 8181 (quickstart), group_a 8182, group_b 8183, group_c 8184
                pages/<page>/  the pages' own agent files · standin.py  agent for pages that show none · _mount.py  group helper
frontend/       Next.js app (3180), one route per doc page; Copilot Runtime at /api/copilotkit*
                harness/agents-{a,b,c}.ts  the guide pages' agent names (no doc step registers them)
autorecorder/   clip recorder (config/pages*.ts, actions/); films only ✅ pages
doc-snapshot/   docs snapshot used by the drift check
assignment.json per-page status, findings and clip links
start-all.sh    starts every server on the harness ports (never 3000 / 8000)
```

## Run

1. `backend/.env`: `OPENAI_API_KEY=...`; `frontend/.env`: `CPK_INTELLIGENCE_API_KEY=...` (quickstart and threads pages); `frontend/.env.local`: `OPENAI_TRANSCRIPTION_API_KEY=...` (Voice). See `.env.example`.
2. `cd backend && uv sync`, `cd frontend && npm install`, then `bash start-all.sh`.
3. Open http://localhost:3180 (quickstart) or http://localhost:3180/<route>.

The quickstart page (`/`) uses the doc's runtime with Intelligence; every other page posts to the same `/api/copilotkit` and is served by a plain runtime holding the guide pages' agents (see the `CHANGED:` lines in `frontend/app/api/copilotkit/[[...slug]]/route.ts`).
