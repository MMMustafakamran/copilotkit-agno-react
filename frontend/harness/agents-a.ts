// CHANGED: agent names the group A guide pages use but no doc step registers. Group file, owned by one builder.
// Every name is served by backend/group_a.py (port 8182) at /<name>/agui (Agno AGUI interface).
import { HttpAgent } from "@ag-ui/client";

const A = "http://localhost:8182"; // CHANGED: group A backend (never 8000)
const at = (name: string) => new HttpAgent({ url: `${A}/${name}/agui` });

export const harnessAgents: Record<string, HttpAgent> = {
  agentic_chat: at("agentic_chat"), // prebuilt-components/chat
  "prebuilt-sidebar": at("prebuilt-sidebar"), // prebuilt-components/sidebar
  "prebuilt-popup": at("prebuilt-popup"), // prebuilt-components/popup
  "chat-customization-css": at("chat-customization-css"), // custom-look-and-feel/css
  "chat-slots": at("chat-slots"), // custom-look-and-feel/slots
  "headless-simple": at("headless-simple"), // custom-look-and-feel/headless-ui
  "headless-complete": at("headless-complete"), // custom-look-and-feel/headless-ui
  "reasoning-default": at("reasoning-default"), // generative-ui/reasoning, reasoning-messages
  "reasoning-custom": at("reasoning-custom"), // generative-ui/reasoning, reasoning-messages
  "my-agent": at("my-agent"), // multimodal-attachments
  frontend_tools: at("frontend_tools"), // frontend-tools
  programmatic_control: at("programmatic_control"), // programmatic-control
};
