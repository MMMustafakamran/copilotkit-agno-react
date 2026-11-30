# ADDED: stand-in agent for the guide pages that show only frontend code (chat, sidebar, popup, chat
# controls, CSS, slots, markdown, headless UI, multimodal, voice, threads, governed actions, WebMCP,
# shared state, components and surfaces). Their Code tab only shows the showcase's sales agent, which
# imports a `tools` package the page never shows. Stand-in: the quickstart's agent (backend/main.py),
# plus the `db` the Frontend Tools page says an agent needs to resume after a frontend tool call.
from agno.agent import Agent
from agno.db.sqlite import SqliteDb
from agno.models.openai import OpenAIChat

agent = Agent(
    model=OpenAIChat(reasoning_effort="none", id="gpt-6-luna"),
    description="A helpful assistant that can answer questions and provide information.",
    instructions="Be helpful and friendly. Format your responses using markdown where appropriate.",
    db=SqliteDb(db_file="tmp/standin.db"),
)
