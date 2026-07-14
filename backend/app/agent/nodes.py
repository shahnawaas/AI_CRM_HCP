import json
from datetime import datetime, timedelta

from .intent import detect_intent

from langchain_core.messages import HumanMessage, SystemMessage

from .llm import llm
from .prompts import SYSTEM_PROMPT

from .tools import log_interaction_tool


def detect_intent_node(state):

    print("\n===== INTENT NODE =====")

    state["intent"] = detect_intent(
        state["user_input"]
    )

    print(state["intent"])

    return state

def extract_information_node(state):

    print("\n===== EXTRACT INFORMATION NODE =====")

    user_input = state["user_input"]

    messages = [
        SystemMessage(content=SYSTEM_PROMPT),
        HumanMessage(content=user_input)
    ]

    response = llm.invoke(messages)

    content = response.content.strip()

    # Remove markdown code fences
    if content.startswith("```"):
        lines = content.split("\n")

        lines = lines[1:]

        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]

        content = "\n".join(lines)

    try:

        extracted_data = json.loads(content)

        # ----------------------------
        # Convert relative dates
        # ----------------------------

        interaction_date = extracted_data.get("interaction_date")

        if interaction_date:

            value = interaction_date.lower().strip()

            if value == "today":
                extracted_data["interaction_date"] = datetime.today().strftime("%Y-%m-%d")

            elif value == "yesterday":
                extracted_data["interaction_date"] = (
                    datetime.today() - timedelta(days=1)
                ).strftime("%Y-%m-%d")

            elif value == "tomorrow":
                extracted_data["interaction_date"] = (
                    datetime.today() + timedelta(days=1)
                ).strftime("%Y-%m-%d")

    except Exception as e:

        print("JSON Parsing Error:", e)
        print(content)

        extracted_data = {
            "raw_response": response.content
        }

    state["extracted_data"] = extracted_data

    return state


def log_interaction_node(state):

    print("\n===== LOG INTERACTION NODE =====")

    result = log_interaction_tool(
        state["extracted_data"]
    )

    state["response"] = result

    return state