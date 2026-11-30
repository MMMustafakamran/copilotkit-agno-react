# CHANGED: group A page agents on port 8182 (start-all.sh). No doc page shows how several page
# agents are served side by side: one AgentOS app with one AGUI interface per agent name, at
# /<name>/agui (see _mount.py). The frontend registers the same names in frontend/harness/agents-a.ts.
from agno.os import AgentOS

from _mount import Group

g = Group("group_a")
# ADDED: pages that show only frontend code and give no Agno agent: the stand-in (standin.py).
g.mount(
    [
        "agentic_chat",  # prebuilt-components/chat
        "prebuilt-sidebar",  # prebuilt-components/sidebar
        "prebuilt-popup",  # prebuilt-components/popup
        "chat-customization-css",  # custom-look-and-feel/css
        "chat-slots",  # custom-look-and-feel/slots
        "headless-simple",  # custom-look-and-feel/headless-ui
        "headless-complete",  # custom-look-and-feel/headless-ui
        "my-agent",  # multimodal-attachments
        "programmatic_control",  # programmatic-control
        "threads",  # copilot-threads-drawer, headless-threads (app/api/copilotkit-intelligence, -threads)
    ],
    "standin.py",
)
# generative-ui/reasoning + custom-look-and-feel/reasoning-messages: Code tab reasoning_agent.py
# CHANGED: served from the harness copy reasoning_agent_fix.py (one line removed: `reasoning=False`, which agno 3 rejects); the verbatim file stays next to it
g.mount(["reasoning-default", "reasoning-custom"], "pages/reasoning/reasoning_agent_fix.py")
# frontend-tools: the page's src/agents/chart_agent.py snippets
g.mount("frontend_tools", "pages/frontend-tools/chart_agent.py")

agent_os = AgentOS(agents=g.agents, interfaces=g.interfaces)
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="group_a:app", port=8182)
