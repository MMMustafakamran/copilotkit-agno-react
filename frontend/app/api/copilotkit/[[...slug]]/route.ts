import {
  CopilotKitIntelligence,
  CopilotRuntime,
  createCopilotRuntimeHandler,
} from "@copilotkit/runtime/v2";
import { AgnoAgent } from "@ag-ui/agno";
// CHANGED: guide pages target other agent names; registered from these group files (no doc step does it).
import { harnessAgents as ga } from "../../../../harness/agents-a";
import { harnessAgents as gb } from "../../../../harness/agents-b";
import { harnessAgents as gc } from "../../../../harness/agents-c";

const runtime = new CopilotRuntime({
  agents: {
    my_agent: new AgnoAgent({ url: "http://localhost:8181/agui" }), // CHANGED: doc port 8000 (never 8000); the page gives no override
  },
  // [!code highlight:9]
  intelligence: new CopilotKitIntelligence({
    apiKey: process.env.CPK_INTELLIGENCE_API_KEY!,
  }),
  // Demo only: the browser sends no x-user-id header, so all visitors share
  // one "anonymous" history. Before you deploy, return the verified session user.
  identifyUser: (request) => ({
    id: request.headers.get("x-user-id") ?? "anonymous",
    name: request.headers.get("x-user-name") ?? "Anonymous",
  }),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit",
});

// CHANGED: every guide page posts to this same /api/copilotkit (as its doc code says) with agent names
// the quickstart never registers, and their Code-tab route.ts is a plain runtime without Intelligence.
// Requests from the quickstart page ("/") go to the doc's runtime above, unchanged; requests from any
// other page go to a plain runtime that holds the quickstart agent plus the guide pages' agents.
const guideHandler = createCopilotRuntimeHandler({
  runtime: new CopilotRuntime({
    agents: {
      my_agent: new AgnoAgent({ url: "http://localhost:8181/agui" }),
      ...ga, ...gb, ...gc,
    },
  }),
  basePath: "/api/copilotkit",
});
const fromQuickstart = (request: Request) => {
  try {
    return new URL(request.headers.get("referer") ?? "").pathname === "/";
  } catch {
    return true;
  }
};
const route = (request: Request) =>
  fromQuickstart(request) ? handler(request) : guideHandler(request);

export const GET = route; // CHANGED: doc `export const GET = handler;` (same for the three below)
export const POST = route;
export const PATCH = route;
export const DELETE = route;
