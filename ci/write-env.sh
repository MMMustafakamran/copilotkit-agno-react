#!/usr/bin/env bash
# CI only: writes this repo's env files from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
set -eu
[ -n "${OPENAI_API_KEY:-}" ] || echo "::warning::secret OPENAI_API_KEY is not set; the Agno agents will fail"
# The doc says `export OPENAI_API_KEY=...`; start-all.sh loads backend/.env with uv --env-file.
printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" > backend/.env
# The quickstart runtime reads CPK_INTELLIGENCE_API_KEY from frontend/.env (doc: `npx copilotkit@latest project select` writes it there).
: > frontend/.env
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env; else echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; quickstart and threads pages need it"; fi
# Voice page transcription key (doc: OPENAI_TRANSCRIPTION_API_KEY), same OpenAI key.
printf 'OPENAI_TRANSCRIPTION_API_KEY=%s\n' "$OPENAI_API_KEY" > frontend/.env.local
