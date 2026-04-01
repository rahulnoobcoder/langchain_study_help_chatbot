# Design Document - Personalized Study Assistant AI

## 1. Problem Statement

Learners consume mixed content formats (PDF, video, audio, images, archives, and web links), but study support is fragmented across tools. This system unifies ingestion, comprehension, resource expansion, assessment, and follow-up interaction in one workflow.

## 2. Goals

- Ingest user-selected content types from files and source links.
- Extract meaningful text from each modality.
- Generate concise structured summaries.
- Identify core topics.
- Recommend relevant additional resources (including multimedia).
- Create quiz questions and evaluate user answers with reasoning.
- Provide follow-up Q&A through a retrieval-grounded chatbot.
- Run locally without paid API keys by default.

## 3. Non-Goals

- Enterprise-scale distributed indexing.
- Full internet crawler behavior.
- Guaranteed transcript availability for every external video source.

## 4. High-Level Architecture

- Frontend (React + Vite):
  - Upload files
  - Submit source links with content type hint
  - Display summary, topics, recommendations, quiz, evaluation, chat
- Backend (Flask):
  - API orchestration
  - Ingestion and extraction pipelines
  - Retrieval and analytics modules
- Storage:
  - Session metadata in JSON
  - Session upload artifacts on local disk
  - Session vector index persisted locally

## 5. Core Modules

1. Ingestion Layer
- File ingestion endpoint: POST /api/ingest
- URL ingestion endpoint: POST /api/ingest-url
- Session tracking and persistence

2. Processing Layer
- Text normalization and chunking
- PDF parsing
- Image OCR (optional local dependency)
- Audio/video transcription (CPU-friendly fallback)
- ZIP recursive extraction

3. Embedding + Vector Storage
- Deterministic local vector encoding for chunks
- Session-level persisted index
- Similarity retrieval for RAG

4. Summarization Engine
- LLM summarization when local model is available
- Extractive fallback summarization otherwise

5. Topic Extraction
- Frequency/phrase-based topic extraction over chunk corpus

6. Recommendation Engine
- Topic-driven domain mapping
- Dynamic web/video/research query links
- Domain-specific priority (including architecture/memory systems)

7. Quiz Generator + Evaluator
- Quiz generation from contextual chunks
- Answer scoring via lexical overlap heuristics
- Explanation and expected answer per question

8. Chatbot (RAG)
- Query chunk index
- Build context window
- LLM answer with fallback grounded output

## 6. URL Ingestion Strategy

- Auto or user-selected content type hint:
  - auto, video, audio, pdf, image, zip, text
- YouTube/video extraction fallback chain:
  1. transcript API path
  2. subtitle/caption retrieval path
  3. audio download + local CPU transcription

## 7. API Design

- POST /api/ingest
  - multipart files
  - optional session_id
- POST /api/ingest-url
  - body: url, optional session_id, optional content_type
- GET /api/sessions/{session_id}/overview
- POST /api/quiz/generate
- POST /api/quiz/evaluate
- POST /api/chat
- GET /api/health

## 8. Data Flow

1. User uploads files or submits URL + content hint.
2. Backend extracts text and warnings per source.
3. Extracted text is chunked and indexed per session.
4. Overview endpoint computes summary/topics/recommendations.
5. Quiz endpoint generates questions from session context.
6. Evaluate endpoint scores and explains responses.
7. Chat endpoint retrieves relevant chunks and answers.

## 9. Error Handling and UX

- Partial extraction does not contaminate summaries/topics with raw failure text.
- Warnings are exposed in ingestion report for transparency.
- Empty extraction results still preserve session and diagnostics.

## 10. Performance Considerations

- Chunking keeps retrieval bounded.
- Session-scoped storage avoids cross-user contamination.
- Reuse cached transcription model instances when available.
- Lightweight deterministic indexing avoids heavy runtime dependencies.

## 11. Security and Privacy

- Local-first storage by default.
- No required paid external API keys.
- Data remains on local disk unless user-provided links are fetched.

## 12. Testing Strategy

- Unit tests for processing and scoring logic.
- Integration tests for API workflows:
  - health
  - ingest + overview
  - URL ingest
  - quiz generate/evaluate
  - chat

## 13. Deployment Notes

- Development run:
  - Flask backend + Vite frontend
- Production hardening recommendations:
  - Serve Flask via WSGI server (gunicorn/waitress)
  - Add request limits and upload size controls
  - Add auth/session isolation for multi-user deployment

## 14. Future Enhancements

- Better semantic embeddings with local model server
- Background jobs for long-running media transcription
- Exportable study packs (summary + quiz + references)
- Personalized recommendation ranking with feedback loop
