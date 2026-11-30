import {
  CopilotKitProvider,
  CopilotChatConfigurationProvider,
  CopilotChat,
  CopilotThreadsDrawer,
} from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";

export default function Page() {
  // CHANGED: doc runtimeUrl is "/api/copilotkit" (the quickstart runtime). In this harness that path serves
  // guide pages from a plain runtime without Intelligence, so this points at a runtime WITH Intelligence
  // (app/api/copilotkit-intelligence), built like the quickstart's.
  return (
    <CopilotKitProvider runtimeUrl="/api/copilotkit-intelligence">
      <CopilotChatConfigurationProvider>
<div style={{ display: "flex", height: "100dvh" }}>
  <CopilotThreadsDrawer />
  <CopilotChat />
</div>
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
}
