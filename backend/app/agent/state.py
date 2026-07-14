from typing import TypedDict, Optional


class AgentState(TypedDict):
    user_input: str
    intent: Optional[str]
    extracted_data: Optional[dict]
    response: Optional[str]