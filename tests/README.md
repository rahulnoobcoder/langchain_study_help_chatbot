# Test Plan

## Automated tests

- Backend unit tests: text chunking, topic extraction, summarization, similarity scoring.
- Backend integration tests: health, file ingestion, overview generation, quiz generation/evaluation, chat response.

## Manual system checks

1. Start backend and frontend.
2. Upload mixed files (pdf + image + zip + txt).
3. Verify summary, topics, and recommendations appear.
4. Generate quiz and submit answers.
5. Ask follow-up questions and verify grounded responses include sources.

## Optional runtime validation

- Install Tesseract + pytesseract for OCR checks.
- Install ffmpeg + faster-whisper for audio/video transcription checks.
- Ensure Ollama with llama3.1 and nomic-embed-text models for full local LLM experience.
