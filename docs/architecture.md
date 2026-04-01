# Personalized Study Assistant AI - Architecture

## High-level Architecture

- Frontend: React + Vite UI for ingestion, summary, topics, recommendations, quiz, and chat.
- Backend: Flask service exposing modular AI endpoints.
- Processing: File extraction for PDF, text, image OCR, audio/video transcription, and ZIP recursion.
- Retrieval: Chunking + deterministic local embeddings + persisted vector index per session.
- Intelligence: Summary, topic extraction, recommendation generation, quiz generation/evaluation, and RAG chat.

## Module Map

1. Ingestion Layer: [backend/app/api/routes.py](../backend/app/api/routes.py) + [backend/app/services/study_pipeline.py](../backend/app/services/study_pipeline.py)
2. Processing Layer: [backend/app/services/file_parsers.py](../backend/app/services/file_parsers.py) + [backend/app/services/text_processing.py](../backend/app/services/text_processing.py)
3. Embedding + Vector Storage: [backend/app/services/embedding_store.py](../backend/app/services/embedding_store.py)
4. Summarization Engine: [backend/app/services/study_pipeline.py](../backend/app/services/study_pipeline.py)
5. Topic Extraction: [backend/app/services/text_processing.py](../backend/app/services/text_processing.py)
6. Recommendation Engine: [backend/app/services/recommendation_engine.py](../backend/app/services/recommendation_engine.py)
7. Quiz Generator + Evaluator: [backend/app/services/study_pipeline.py](../backend/app/services/study_pipeline.py)
8. Chatbot (RAG): [backend/app/services/study_pipeline.py](../backend/app/services/study_pipeline.py)
9. Backend API: [backend/app/main.py](../backend/app/main.py)
10. Frontend UI: [frontend/src/App.jsx](../frontend/src/App.jsx)

## Data Flow

1. User uploads files from frontend.
2. Backend stores files under data/uploads/{session_id}.
3. Extractor converts content into text.
4. Text splitter chunks content.
5. Embedding service indexes chunks in per-session JSON vector index.
6. Downstream modules query chunks for summary, topics, quiz, and chat.

## Local-first Runtime

- No paid API keys required in baseline mode.
- Uses Ollama locally for LLM and embeddings when available.
- Falls back to deterministic local logic when LLM is unavailable.
- OCR/transcription modules are enabled when local dependencies are installed (Tesseract, ffmpeg, faster-whisper).
