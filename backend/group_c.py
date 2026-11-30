# CHANGED: group C page agents on port 8184 (start-all.sh). No doc page shows how several page
# agents are served side by side: one AgentOS app with one AGUI interface per agent name, at
# /<name>/agui (see _mount.py). The frontend registers the same names in frontend/harness/agents-c.ts.
from agno.os import AgentOS

from _mount import Group

g = Group("group_c")
# ADDED: Shared State and Agent Read-Only Context show only frontend code (no Agno agent): stand-in.
g.mount(["shared-state-read-write", "readonly-state-agent-context"], "standin.py")
# Doc agent: human-in-the-loop main.py (+ tools/frontend.py), served under the page's agent id.
g.mount("hitl-in-chat", "pages/human-in-the-loop/main.py")
# Doc agent: multi-agent/subagents src/agents/subagents.py (supervisor `agent` from the Code tab).
g.mount("subagents", "pages/subagents/subagents.py")
# Governed Actions, WebMCP and Render agent state use the quickstart agent (my_agent, 8181).

agent_os = AgentOS(agents=g.agents, interfaces=g.interfaces)
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="group_c:app", port=8184)
