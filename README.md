# Personalized Study Assistant AI

A full local-first AI learning product that ingests study content from multiple formats and turns it into structured learning workflows: summary, topics, recommendations, quizzes, answer evaluation, and grounded Q&A chat.

Backend runtime uses Flask (adapted from the preferred FastAPI stack) to ensure reliable installation on Python 3.14 in CPU-only environments.

## Features

- Multi-format ingestion
  - PDF, TXT, Markdown
  - Images with OCR (Tesseract)
  - Audio transcription (CPU local, faster-whisper fallback)
  - Video extraction with subtitle-stream fallback, then audio transcription (ffmpeg + faster-whisper)
  - URL ingestion (article pages, PDF URLs, YouTube with captions)
  - ZIP archive recursive ingestion
- Processing pipeline
  - Text normalization and chunking
  - Structured summary generation
  - Key topic extraction
  - Learning resource recommendations
- Retrieval system
  - Local embeddings
  - Persisted local vector index per session
  - RAG retrieval for chatbot answers
- Assessment system
  - Quiz generation
  - Quiz answer evaluation with reasoning and per-question scoring
- Frontend web application
  - Session-aware, responsive, modern UI
  - Upload, insight dashboard, quiz workflow, chat assistant

## Architecture

See [docs/architecture.md](docs/architecture.md) for module and data-flow details.

## Project Structure

- backend/
- frontend/
- data/
- logs/
- tests/
- docs/
- README.md

## Local-first Baseline (Zero API keys)

### Works without any API keys

- Full backend and frontend execution
- Ingestion of text/PDF/zip pipelines
- Chunking, topic extraction, recommendations
- Quiz generation/evaluation fallback logic
- Chat fallback logic grounded in retrieved chunks
- Optional local LLM usage via Ollama (still no keys)
- CPU-only baseline install (no GPU packages installed from default requirements)
- If extraction is partial, warnings are shown in the upload panel and not injected into summary/topics.

### Optional local integrations (no paid keys, but system dependencies needed)

- OCR for images
  - Requires Tesseract installed on system
  - Python package: pytesseract
- Audio/video transcription
  - Uses local ffmpeg binary (system ffmpeg or `imageio-ffmpeg` package)
  - Python package: faster-whisper
  - YouTube link extraction packages: youtube-transcript-api + yt-dlp
- Richer LLM responses
  - Requires Ollama running locally with pulled models

### Optional external APIs

No external paid API integrations are required or enabled by default.
If you add one later, keep it behind environment flags in `.env` and preserve baseline local mode.

## Prerequisites

- Python 3.11+ (tested with local venv)
- Node.js 18+
- npm

Optional but recommended:
- Ollama
- Tesseract OCR
- ffmpeg

## Setup

### 1. Clone and configure env

Copy environment template:

```powershell
Copy-Item .env.example .env
```

### 2. Backend setup (use existing venv)

If your existing environment is in `venv`:

```powershell
venv\Scripts\Activate.ps1
```

If your existing environment is in `.venv`:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r backend/requirements.txt
```

Install optional local enrichments (OCR + transcription):

```powershell
pip install -r backend/requirements-optional.txt
```

Note: optional transcription dependencies are not installed in baseline mode and may include large ML packages. Keep them disabled for strict CPU-only lightweight setups.

### 3. Frontend setup

```powershell
cd frontend
npm install
cd ..
```

## Run

### Start backend

```powershell
cd backend
c:/Users/Rahul/Desktop/des_lab_langchain/.venv/Scripts/python.exe -m flask --app app.main run --host 0.0.0.0 --port 8000 --debug
```

### Start frontend

```powershell
cd frontend
npm run dev
```

Frontend: http://localhost:5173
Backend API base: http://localhost:8000/api

## Ollama local model setup

Install and run Ollama, then pull models:

```powershell
ollama pull llama3.1:8b
ollama pull nomic-embed-text
```

Ensure `.env` has:

```env
USE_OLLAMA=true
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1:8b
OLLAMA_EMBEDDING_MODEL=nomic-embed-text
```

## API Endpoints

- `POST /api/ingest`
  - multipart file upload (`files`) + optional `session_id`
- `POST /api/ingest-url`
  - JSON body: `url` + optional `session_id`
- `GET /api/sessions/{session_id}/overview`
- `POST /api/quiz/generate`
- `POST /api/quiz/evaluate`
- `POST /api/chat`
- `GET /api/health`

## Testing

Run backend tests:

```powershell
cd backend
pytest -q
```

Manual end-to-end checklist: [tests/README.md](tests/README.md)

## Example Usage Flow

1. Upload lecture notes (PDF) and screenshots (images).
2. Review generated summary, key topics, and resources.
3. Generate 5-question quiz.
4. Submit answers and inspect reasoning-based score.
5. Ask targeted follow-up questions in chat.

## Development Log

See [logs/dev_log.md](logs/dev_log.md) for build decisions, errors, and fixes.
