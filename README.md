# AI Interview Simulator

A multimodal mock interview application for students and job seekers, developed as a team project for the DITE Hackathon. It offers role-specific interview practice, spoken-answer transcription, structured feedback and PDF reports. It is a coaching prototype, not a validated hiring or psychological assessment system.

## Problem
Candidates often lack access to realistic, repeatable interview practice. The application brings interview questions, spoken responses, feedback and progress summaries into one workflow.

## Features
- Role-based question bank and optional job-description/resume-based question generation.
- Browser microphone recording, speech transcription and speech-delivery metrics.
- LLM-assisted answer evaluation with a deterministic local heuristic fallback.
- Experimental webcam telemetry, optional and not a reliable measure of confidence, competence or employability.
- Session history, score summaries and PDF report export.

![Interview workspace](app/frontend/docs/screenshots/phase4-screen2-interview.png)

![Sample analysis](app/frontend/docs/screenshots/phase4-screen3-analysis.png)

Screenshots document the existing application; sample scores are illustrative, not measured evaluation performance.

## Architecture

```mermaid
flowchart LR
  U[Browser] --> F[React / Vite / Zustand]
  F -->|REST JSON and uploads| B[FastAPI]
  B --> Q[Question bank]
  B --> L[LLM adapter: Groq / OpenRouter / heuristic]
  B --> S[Speech transcription]
  B --> V[Optional vision analysis]
  B --> D[(MongoDB or SQLite)]
  B --> P[ReportLab PDF]
```

The existing frontend uses React, TypeScript, Vite, Zustand, Tailwind CSS, GSAP and Chart.js. The Python backend uses FastAPI, SQLAlchemy, PyMongo and ReportLab. Groq and OpenRouter are configurable external providers. The default local database is SQLite. Some optional local speech and vision dependencies require separate installation and compatibility checks.

## Project layout

```text
app/
  backend/
    app/
      api/endpoints/       # session and report endpoints
      models/              # persistence and request/response schemas
      services/            # scoring, speech, vision, LLM services
      data/                # question bank and model asset
    requirements.txt
  frontend/
    src/
      api/                 # API client
      components/          # reusable interface
      pages/               # interview, history and report
      store/               # session state machine
    docs/                  # architecture and screenshots
    package.json
  run_backend.bat
  run_frontend.bat
render.yaml
vercel.json
```

Root Node helpers and agent/development assets remain for compatibility; the supported runtime entrypoints are app/backend and app/frontend.

## Run locally (Windows PowerShell)

Prerequisites: Python 3.11 (matches the Render manifest), Node.js 24 (Vite 8 requires Node 20.19+ or 22.12+), Git. Use a fresh local database and synthetic input.

```powershell
git clone https://github.com/Jawad-larik/AI-Interview-Simulator.git
cd AI-Interview-Simulator
cd app/backend
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

In a separate PowerShell terminal, from the repository root:

```powershell
cd app/frontend
npm ci
npm run dev
```

Open http://localhost:5173 and http://127.0.0.1:8000/docs. Vite proxies /api to local port 8000 by default. Deployment can set VITE_API_URL to a backend origin without the /api suffix. Do not copy server credentials to Vite variables.

### Configuration

The backend loads app/backend/.env. Set DATABASE_URL to a SQLite or MongoDB URI; MONGODB_URI is a compatibility alias. GROQ_API_KEY and OPENROUTER_API_KEY are optional server-side credentials; corresponding model IDs are configurable via GROQ_MODEL and OPENROUTER_MODEL. The scoring weights are WEIGHT_CONTENT, WEIGHT_CLARITY and WEIGHT_CONFIDENCE. DEMO_MODE controls intended demo behavior (seeding enforcement is an outstanding fix). Never commit live .env files.

Without configured AI providers, the text evaluator can use a deterministic heuristic. Local speech and vision require optional packages, model availability and hardware/environment checks. A missing provider must be presented as unavailable, not as a successful measurement (known implementation issue to be corrected).

## Testing and quality

```powershell
# app/frontend
npm ci
npm run lint
npm run build
```

Proposed CI adds the real transition-rule test and backend scoring/speech unit tests. Full backend API, MongoDB, UI and provider-fallback tests are planned. Do not interpret example screenshots, test files or workflow configuration as evidence of a passing CI run.

## Privacy, limitations and deployment

This repository is currently a prototype. Use only fictional or explicitly authorized resumes, transcripts and media. Uploaded resume/JD text can be retained by the backend and sent to the configured LLM provider; audio can be sent to Groq, and webcam frames are sent to the backend. The current session authorization, data retention, upload limits and simulated fallback behavior require hardening before collection of real candidate data or use in production. Browser speech recognition may also involve browser-provider processing.

Historical demos must be labeled as samples. Scores are heuristic coaching feedback, not validated measures of personality, confidence, employability or suitability for a job. No latency, accuracy, uptime or fairness benchmark is claimed.

## Team and licensing

Developed as a DITE Hackathon team project. Muhammad Jawad Larik served as team lead. Contributor attribution and asset rights must be confirmed before choosing an open-source license. No open-source license is granted by this README.

See [architecture notes](app/frontend/docs/system-architecture.md) and [API reference](app/frontend/docs/api-reference.md) for historical implementation detail; both should be reconciled with the current source before use as a contract.
