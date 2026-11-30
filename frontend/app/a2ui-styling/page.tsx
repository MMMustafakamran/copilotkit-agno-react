"use client";
// ADDED: the Styling page themes A2UI surfaces but has no agent or page of its own; the surfaces come
// from the Fixed Schema A2UI page's Agno agent and catalog (its runtime and chat).
import { CopilotKit } from "@copilotkit/react-core/v2";
import { catalog } from "../a2ui-fixed-schema/a2ui/catalog";
import { Chat } from "../a2ui-fixed-schema/chat";

export default function Page() {
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-a2ui-fixed-schema" agent="a2ui-fixed-schema" a2ui={{ catalog }}>
      <div style={{ height: "100vh" }}>
        <Chat />
      </div>
    </CopilotKit>
  );
}
