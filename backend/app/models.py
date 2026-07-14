from sqlalchemy import Column, Integer, String, DateTime, Text, JSON
from datetime import datetime

from .database import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)

    # HCP Information
    hcp_name = Column(String(200), nullable=False)

    # Visit, Call, Email, Conference
    interaction_type = Column(String(100), nullable=False)

    # Date and Time of interaction
    interaction_date = Column(DateTime, nullable=True)

    # Multiple attendees
    attendees = Column(JSON, nullable=True)

    # User's original notes/chat
    discussion = Column(Text, nullable=False)

    # AI Generated Summary
    summary = Column(Text, nullable=True)

    # AI Extracted Topics
    topics_discussed = Column(JSON, nullable=True)

    # AI Extracted Resources Shared
    resources_shared = Column(JSON, nullable=True)

    # AI Suggested Follow-up
    follow_up_actions = Column(Text, nullable=True)

    # Positive / Neutral / Negative
    sentiment = Column(String(50), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)