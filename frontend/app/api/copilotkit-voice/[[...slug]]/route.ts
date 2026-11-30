// Doc: https://docs.copilotkit.ai/agno/voice (Backend > Next.js API route), verbatim.
// src/app/api/copilotkit-voice/[[...slug]]/route.ts
import type { NextRequest } from "next/server";
import {
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { createTranscriptionService } from "@/lib/transcription-service";
import { HttpAgent } from "@ag-ui/client";

const AGENT_URL = "http://localhost:8181"; // CHANGED: the quickstart's Agno agent (main.py, /agui); doc: process.env.AGENT_URL || "http://localhost:8000"

const voiceDemoAgent = new HttpAgent({ url: `${AGENT_URL}/agui` });

let cachedHandler: ((req: Request) => Promise<Response>) | null = null;
function getHandler(): (req: Request) => Promise<Response> {
  if (cachedHandler) return cachedHandler;

  const runtime = new CopilotRuntime({
    agents: {
      // @ts-expect-error -- see main route.ts
      "voice-demo": voiceDemoAgent,
      // @ts-expect-error -- see main route.ts
      default: voiceDemoAgent,
    },
    transcriptionService: createTranscriptionService(),
  });

  cachedHandler = createCopilotRuntimeHandler({
    runtime,
    basePath: "/api/copilotkit-voice",
  });
  return cachedHandler;
}

export const POST = (req: NextRequest) => getHandler()(req);
export const GET = (req: NextRequest) => getHandler()(req);
export const PUT = (req: NextRequest) => getHandler()(req);
export const DELETE = (req: NextRequest) => getHandler()(req);
