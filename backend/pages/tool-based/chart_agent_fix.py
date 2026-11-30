# Harness copy of chart_agent.py (the verbatim doc agent) with one FIX line; this copy is the one served.
# Doc: generative-ui/tool-based, src/agents/chart_agent.py (both snippets). The page shows the
# second snippet (the db) after the first one uses it; placed first so the file runs.
from agno.agent import Agent
from agno.models.openai import OpenAIChat
from agno.tools import tool
from agno.db.sqlite import SqliteDb  # CHANGED: step 2 snippet, moved above the Agent that uses `db`

db = SqliteDb(db_file="tmp/agno.db")  # CHANGED: step 2 snippet, moved above the Agent that uses `db`

# ADDED: SYSTEM_PROMPT is used by the page but never defined or shown.
SYSTEM_PROMPT = "You are a data visualization assistant. When the user asks for a chart, call render_bar_chart."


@tool(external_execution=True)
def render_bar_chart(title: str, data: list[dict]):
    """
    Render a bar chart in the chat.

    Call this whenever the user asks for a chart or a comparison.

    Args:
        title (str): A concise chart title.
        data (list[dict]): Items shaped `{label, value}`.
    """


agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),  # CHANGED: FIX gpt-6-luna rejects the tool call without reasoning_effort="none" (the quickstart agent sets it); verbatim agent: chart_agent.py
    db=db,
    tools=[render_bar_chart],
    instructions=SYSTEM_PROMPT,
)
