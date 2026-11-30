// CHANGED: agent names the group C pages use but no doc step registers (shared state, HITL, sub-agents).
// Served by backend/group_c.py on 8184 at /<name>/agui (AgentOS + AGUI, as the quickstart serves its agent).
// Governed Actions, WebMCP and Render agent state run on the quickstart agent (my_agent).
import { HttpAgent } from "@ag-ui/client";

const C = "http://localhost:8184"; // CHANGED: group C backend (never 8000)
const at = (name: string) => new HttpAgent({ url: `${C}/${name}/agui` });

export const harnessAgents: Record<string, HttpAgent> = {
  "shared-state-read-write": at("shared-state-read-write"), // shared-state (stand-in agent)
  "readonly-state-agent-context": at("readonly-state-agent-context"), // shared-state/agent-readonly (stand-in agent)
  "hitl-in-chat": at("hitl-in-chat"), // human-in-the-loop (doc main.py)
  subagents: at("subagents"), // multi-agent/subagents (doc subagents.py)
};
