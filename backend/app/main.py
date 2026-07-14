from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine
from .models import Base
from .routers import interaction
from .routers import chat

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI CRM HCP Backend"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(interaction.router)
app.include_router(chat.router)


@app.get("/")
def home():
    return {
        "message": "AI CRM Backend Running"
    }