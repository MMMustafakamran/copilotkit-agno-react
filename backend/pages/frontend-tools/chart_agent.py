# Doc: https://docs.copilotkit.ai/agno/frontend-tools, "How it works in code", both
# src/agents/chart_agent.py snippets, verbatim except the tagged lines.
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from agno.tools import tool

# Step 2 snippet ("Give the agent somewhere to store the paused run"), placed before Agent(...)
# because step 1 already uses `db`.
from agno.db.sqlite import SqliteDb

db = SqliteDb(db_file="tmp/agno.db")

# ADDED: SYSTEM_PROMPT is used by the snippet but never defined on the page.
SYSTEM_PROMPT = "You are a helpful assistant. Use your tools when the user asks for something they do."


@tool(external_execution=True)
def render_bar_chart(title: str, data: list[dict]):
    """
    Render a bar chart in the chat.

    Call this whenever the user asks for a chart or a comparison.

    Args:
        title (str): A concise chart title.
        data (list[dict]): Items shaped `{label, value}`.
    """


# ADDED: the page's frontend registers `change_background` with useFrontendTool, but the page's agent
# snippet only declares `render_bar_chart`. Declaration copied from the page's Code tab (main.py).
@tool(external_execution=True)
def change_background(background: str):
    """
    Change the background color of the chat.
    ONLY call this tool when the user explicitly asks to change the background.
    Never call it proactively or as part of another response.
    Can be anything that the CSS background attribute accepts. Prefer gradients.

    Args:
        background (str): The CSS background value. Prefer gradients.
    """


agent = Agent(
    # model=OpenAIChat(id="gpt-6-luna"),  # doc line: gpt-6-luna rejects the tool call without reasoning_effort="none" (400)
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),  # CHANGED: reasoning_effort="none", as the quickstart's agent has it
    db=db,
    tools=[render_bar_chart, change_background],  # CHANGED: doc tools=[render_bar_chart]; + the page's frontend tool
    instructions=SYSTEM_PROMPT,
)
