# Personalized Study Assistant AI

Personalized Study Assistant AI is a local-first learning system that ingests files and source links, extracts knowledge, and provides an end-to-end learning workflow with summaries, topic understanding, recommendations, quizzes, evaluation, and RAG chat.

## What This Project Delivers

- Multi-source ingestion:
  - Files: PDF, TXT, Markdown, images, audio, video, ZIP
  - Links: article pages, PDF URLs, YouTube/video/audio URLs
  - User-selected source content type for URL ingestion (auto/video/audio/pdf/image/zip/text)
- Knowledge extraction:
  - OCR (optional local dependency)
  - Video/audio transcription with CPU-friendly fallback (faster-whisper)
  - Topic extraction and structured summarization
- Learning expansion:
  - Topic-driven recommendation engine (not generic hardcoded links)
  - Multimedia discovery links (tutorials, lectures, research)
- Self-assessment:
  - Quiz generation
  - Per-answer evaluation with reasoning
- RAG assistant:
  - Session-aware chat over ingested material

## Stack

- Backend: Flask + Python
- Frontend: React + Vite
- Retrieval: local persisted vector index (session-scoped)
- Local AI runtime:
  - Ollama for LLM responses (optional but supported)
  - faster-whisper for CPU transcription fallback
  - yt-dlp + youtube-transcript-api for YouTube extraction

Detailed architecture docs:
- [docs/architecture.md](docs/architecture.md)
- [docs/design_doc.md](docs/design_doc.md)

## Repository Layout

- backend/
- frontend/
- data/
- logs/
- tests/
- docs/

## Baseline Mode (No API Keys)

Works without paid APIs by default:

- File and URL ingestion
- Summaries, topics, recommendations
- Quiz generation and evaluation
- RAG chat with local retrieval

Optional local tools (no paid keys) improve depth:

- Ollama (better summary/chat/quiz language quality)
- Tesseract + pytesseract (image OCR)
- ffmpeg (video/audio processing)

## Prerequisites

- Python 3.11+
- Node.js 18+
- npm

Recommended local tools:

- Ollama
- ffmpeg
- Tesseract OCR

## Setup

1. Create env file:

```powershell
Copy-Item .env.example .env
```

2. Activate virtual environment:

```powershell
.venv\Scripts\Activate.ps1
```

3. Install backend dependencies:

```powershell
pip install -r backend/requirements.txt
```

4. Install frontend dependencies:

```powershell
cd frontend
npm install
cd ..
```

## Run

Start backend:

```powershell
cd backend
c:/Users/Rahul/Desktop/des_lab_langchain/.venv/Scripts/python.exe -m flask --app app.main run --host 0.0.0.0 --port 8000 --debug
```

Start frontend:

```powershell
cd frontend
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000/api

## Optional Ollama Setup

```powershell
ollama pull llama3.1:8b
ollama pull nomic-embed-text
```

Then set in .env:

```env
USE_OLLAMA=true
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1:8b
OLLAMA_EMBEDDING_MODEL=nomic-embed-text
```

## API Endpoints

- POST /api/ingest
- POST /api/ingest-url
- GET /api/sessions/{session_id}/overview
- POST /api/quiz/generate
- POST /api/quiz/evaluate
- POST /api/chat
- GET /api/health

## Testing

```powershell
cd backend
pytest -q
```

Manual checklist: [tests/README.md](tests/README.md)

## Submission Notes

- Product is fully local-first and CPU-compatible.
- Supports user-selected content type plus source link ingestion.
- Handles content extraction, summarization, topic understanding, recommendations, quiz/evaluation, and chatbot in one unified system.

## Logs

Development log: [logs/dev_log.md](logs/dev_log.md)
