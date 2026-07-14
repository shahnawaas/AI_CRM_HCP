from langgraph.graph import StateGraph, END

from .state import AgentState
from .nodes import (
    extract_information_node,
    log_interaction_node
)

builder = StateGraph(AgentState)

# Nodes
builder.add_node(
    "extract_information",
    extract_information_node
)

builder.add_node(
    "log_interaction",
    log_interaction_node
)

# Entry Point
builder.set_entry_point(
    "extract_information"
)

# Flow
builder.add_edge(
    "extract_information",
    "log_interaction"
)

builder.add_edge(
    "log_interaction",
    END
)

graph = builder.compile()