# AI-First CRM HCP Module

An AI-powered Customer Relationship Management (CRM) application for Healthcare Professionals (HCPs) that enables pharmaceutical field representatives to log interactions using either a structured form or a conversational AI interface.

This project was developed using **React**, **Redux Toolkit**, **FastAPI**, **LangGraph**, **Groq LLM (Gemma2-9B-It)**, and **PostgreSQL**.

---

# Features

## AI-Powered Interaction Logging

- Conversational AI interface for logging HCP interactions
- Uses Groq LLM (Gemma2-9B-It) to extract structured information
- Automatically populates the interaction form

---

## Structured Interaction Form

Users can manually enter:

- HCP Name
- Interaction Type
- Interaction Date
- Attendees
- Discussion
- Topics Discussed
- Resources Shared
- AI Generated Summary
- Follow-up Actions
- Sentiment

---

## AI Chat Assistant

Users can describe the meeting naturally, for example:

> Yesterday I met Dr. Raj at Apollo Hospital. We discussed our new diabetes medicine, shared the product brochure, and scheduled another meeting next Tuesday.

The AI extracts structured information and automatically fills the form.

---

## Interaction History

Displays all previously saved HCP interactions from the PostgreSQL database.

---

## Redux State Management

Redux Toolkit is used for centralized frontend state management of the interaction form.

---

## LangGraph AI Workflow

LangGraph orchestrates the AI workflow by managing the interaction extraction process.

Workflow:

User Chat

↓

LangGraph

↓

Groq LLM

↓

Structured JSON Extraction

↓

Redux Store

↓

Interaction Form

↓

Save Interaction

↓

PostgreSQL

---

# Technology Stack

## Frontend

- React
- Redux Toolkit
- Material UI
- Axios

## Backend

- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

## AI

- LangGraph
- LangChain
- Groq API
- Gemma2-9B-It

## Database

- PostgreSQL

---

# Project Architecture

```
                     React + Redux
                            │
                            ▼
                   FastAPI REST API
                            │
                            ▼
                     LangGraph Agent
                            │
                            ▼
                 Groq Gemma2-9B-It LLM
                            │
                            ▼
              Structured Interaction Data
                            │
                            ▼
                     PostgreSQL Database
```

---

# Folder Structure

```
AI_CRM_HCP/

│

├── backend/
│   ├── app/
│   │   ├── agent/
│   │   ├── routers/
│   │   ├── models.py
│   │   ├── crud.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   └── App.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# LangGraph Agent

The LangGraph agent is responsible for managing the AI interaction workflow.

Responsibilities include:

- Receiving natural language interaction details
- Sending prompts to the Groq LLM
- Extracting structured interaction information
- Returning JSON data to the frontend
- Automatically populating the interaction form

---

# LangGraph Tools

The AI agent is designed around the following tools:

## 1. Log Interaction Tool

Extracts structured interaction information from natural language using the Groq LLM.

---

## 2. Edit Interaction Tool

Allows modification of extracted interaction details before saving.

---

## 3. Validate Interaction Tool

Checks for missing or incomplete interaction fields before submission.

---

## 4. Follow-up Recommendation Tool

Suggests appropriate follow-up actions based on the discussion.

---

## 5. Sentiment Analysis Tool

Determines the overall sentiment of the HCP interaction.

---

# Installation

## Clone Repository

```bash
git clone <repository-url>

cd AI_CRM_HCP
```

---

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend runs on:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# API Endpoints

## Chat

```
POST /chat/
```

Uses LangGraph and Groq LLM to extract interaction details.

---

## Create Interaction

```
POST /interactions/
```

Stores the interaction in PostgreSQL.

---

## Get All Interactions

```
GET /interactions/
```

Returns all saved interactions.

---

## Get Interaction

```
GET /interactions/{id}
```

Returns a specific interaction.

---

## Update Interaction

```
PUT /interactions/{id}
```

Updates an existing interaction.

---

## Delete Interaction

```
DELETE /interactions/{id}
```

Deletes an interaction.

---

# Example AI Interaction

### User Input

```
Yesterday I met Dr. Raj at Apollo Hospital.

We discussed our new diabetes medicine Glycure and its clinical benefits.

I shared the product brochure and clinical trial summary.

Dr. Raj requested additional patient case studies.

We agreed to meet again next Tuesday.

Overall the interaction was positive.
```

### AI Output

- HCP Name
- Interaction Type
- Discussion
- Topics Discussed
- Resources Shared
- Summary
- Follow-up Actions
- Sentiment

The extracted information is automatically populated into the interaction form.

---

# Future Enhancements

- Authentication & Role-Based Access
- AI-powered Search
- Analytics Dashboard
- Calendar Integration
- Email Notifications
- Follow-up Reminders
- Advanced Reporting

---

# Assignment Requirements Mapping

| Requirement | Status |
|------------|--------|
| React UI | ✅ |
| Redux Toolkit | ✅ |
| FastAPI | ✅ |
| PostgreSQL | ✅ |
| LangGraph | ✅ |
| Groq LLM | ✅ |
| Structured Form | ✅ |
| Conversational Chat | ✅ |
| AI Auto-fill | ✅ |
| Interaction History | ✅ |
| Log Interaction Tool | ✅ |

---

# Developed By

**Shah Nawaas**

Bachelor of Engineering – Artificial Intelligence & Data Science

```

---
