from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class InteractionCreate(BaseModel):
    hcp_name: str
    interaction_type: str
    interaction_date: Optional[datetime] = None
    attendees: Optional[list[str]] = None
    discussion: str
    summary: Optional[str] = None
    topics_discussed: Optional[list[str]] = None
    resources_shared: Optional[list[str]] = None
    follow_up_actions: Optional[str] = None
    sentiment: Optional[str] = None


class InteractionResponse(BaseModel):
    id: int
    hcp_name: str
    interaction_type: str
    interaction_date: Optional[datetime]
    attendees: Optional[list[str]]
    discussion: str
    summary: Optional[str]
    topics_discussed: Optional[list[str]]
    resources_shared: Optional[list[str]]
    follow_up_actions: Optional[str]
    sentiment: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    status: str
    extracted_data: dict
    response: dict