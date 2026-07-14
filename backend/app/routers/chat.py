from fastapi import APIRouter

from ..agent.graph import graph
from ..schemas import ChatRequest

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"]
)


@router.post("/")
def chat(request: ChatRequest):

    state = {
        "user_input": request.message,
        "intent": None,
        "extracted_data": None,
        "response": None
    }

    result = graph.invoke(state)

    return {
        "status": "success",
        "extracted_data": result["extracted_data"],
        "response": result["response"]
    }