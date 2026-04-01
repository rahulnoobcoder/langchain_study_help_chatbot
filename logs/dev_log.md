# Development Log

## 2026-04-01

### Phase 1 - Project setup
- Created production project structure: backend, frontend, data, logs, tests, docs.
- Added backend module scaffolding and frontend Vite + React scaffolding.
- Chose local-first architecture with Flask backend + Ollama-compatible local inference hooks.

### Phase 2 - Backend system modules
- Implemented configuration system and logger.
- Implemented session store persistence with JSON-backed metadata.
- Built ingestion + extraction pipeline supporting PDF, text, images (OCR), audio, video, and ZIP recursion.
- Built text processing layer for chunking, extractive summarization fallback, topic extraction, and lexical similarity scoring.
- Built embedding + vector storage layer using persisted deterministic vectors (CPU-safe, no binary DB dependency).
- Built summarization, recommendation, quiz generation/evaluation, and RAG chat modules.
- Added Flask routes for all product workflows.

### Phase 3 - Frontend system modules
- Implemented responsive React UI with:
  - multi-file upload ingestion
  - summary/topics/recommendations display
  - quiz generation + answer evaluation workflow
  - session-based chatbot
- Added non-boilerplate visual design with custom type pairing, layered gradients, and motion.

### Phase 4 - Quality and testing
- Added unit tests for processing utilities.
- Added API integration tests for health, ingestion, overview, quiz, and chat.
- Added .env.example, architecture docs, and repository hygiene files.

### Errors and fixes
- Encountered unresolved import diagnostics before dependency installation.
- Planned fix: install backend and frontend dependencies using the existing virtual environment.
- Added robust fallbacks when optional local runtimes (Ollama, Tesseract, Whisper, ffmpeg) are unavailable.
- Refined dependency split:
  - `backend/requirements.txt` keeps baseline runtime lightweight and API-key-free.
  - `backend/requirements-optional.txt` enables OCR and transcription extras.
- Python 3.14 dependency resilience fix:
  - Switched API layer from FastAPI/Pydantic to Flask to avoid pydantic-core build instability.
  - Replaced external vector DB dependency with a persisted pure-Python vector index.
  - Preserved all endpoint contracts used by frontend (`/api/ingest`, `/api/sessions/<id>/overview`, quiz, chat).
- CPU-only policy enforced:
  - Baseline install avoids GPU-specific packages.
  - Optional transcription package remains opt-in and local.
- Installation issue details:
  - Initial install failed on `pydantic-core` build path due Python 3.14 wheel/toolchain/network instability.
  - Resolved by migrating to Flask + standard-library dataclasses for API contracts.

### Final validation snapshot
- Backend dependency install completed successfully with CPU-only baseline requirements.
- Backend tests: `6 passed`.
- Frontend dependencies installed successfully.
- Frontend production build succeeded via Vite.
- Workspace diagnostics show no current code errors.

### Follow-up iteration - video ingestion and UI refinement
- Implemented resilient video extraction flow:
  - Added ffmpeg binary auto-discovery (`ffmpeg` on PATH or `imageio-ffmpeg`).
  - Added subtitle-stream extraction fallback for videos before audio transcription.
  - Added structured extraction warnings instead of injecting failure text into summary/topic pipeline.
- Added regression test to verify video upload warnings are returned and overview summary stays clean when no text is extracted.
- Improved uploader UX slightly:
  - Added latest ingestion stats (files/chunks).
  - Added warning panel for per-file extraction issues.
  - Added subtle panel hover polish without changing the overall design language.

### Follow-up iteration - URL ingestion completion
- Implemented URL ingestion end-to-end:
  - Backend endpoint: `POST /api/ingest-url`.
  - Frontend uploader now supports URL input and ingestion.
- Added URL extraction handlers:
  - HTML/article text extraction.
  - PDF URL text extraction.
  - YouTube caption ingestion path (when transcript package and captions are available).
- Added backend tests for URL endpoint and integration.
- Validation after changes:
  - Backend tests: `8 passed`.
  - Frontend production build: successful.

### Follow-up iteration - robust YouTube video link support
- Added baseline dependencies for source-link video ingestion:
  - `youtube-transcript-api`
  - `yt-dlp`
  - `faster-whisper` (CPU fallback transcription)
- Implemented layered YouTube extraction path:
  1. transcript API
  2. subtitle tracks via yt-dlp metadata
  3. audio download + CPU transcription fallback
- Added source-link content type selector in UI (`Auto`, `Video`, `Audio`, `PDF`, `Image`, `ZIP`, `Text/Webpage`).
- Verified on provided YouTube URL: URL ingestion now indexes chunks successfully.

### Follow-up iteration - recommendation relevance and local video robustness
- Reworked recommendation engine to be topic-driven instead of generic fallback-heavy links.
  - Added domain mapping for computer architecture / memory hierarchy / cache coherence / HPC.
  - Added dynamic search/video/scholar links generated from extracted topics.
  - Removed irrelevant fixed fallback behavior (e.g., unrelated channel defaults).
- Strengthened local video extraction fallback:
  - Added direct source-video transcription fallback when ffmpeg audio extraction path fails.
  - Upgraded faster-whisper model usage to cached `base` model for better transcription quality.
- UI polish:
  - Long recommendation links now wrap instead of overflowing cards.
- Validation:
  - Backend tests: `10 passed`.
  - Frontend production build: successful.

### Improvement notes
- Baseline mode works without paid API keys.
- Optional capabilities are clearly documented and toggled by environment/system dependencies.
- Future extension point kept for external APIs via .env flags without changing baseline behavior.
