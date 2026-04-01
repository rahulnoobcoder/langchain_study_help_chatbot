import { useRef } from "react";

export default function FileUploader({ onUpload, loading, sessionId }) {
  const inputRef = useRef(null);

  async function handleUpload() {
    if (!inputRef.current?.files?.length || loading) {
      return;
    }

    const files = Array.from(inputRef.current.files);
    await onUpload(files);
    inputRef.current.value = "";
  }

  return (
    <section className="panel panel-upload">
      <div className="panel-header">
        <h2>Ingestion Layer</h2>
        <span className="pill">Session: {sessionId || "new"}</span>
      </div>
      <p className="subtle">
        Upload PDF, image, audio, video, or ZIP bundles. Text extraction, OCR, and transcription run automatically.
      </p>
      <div className="upload-controls">
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.txt,.md,.png,.jpg,.jpeg,.webp,.wav,.mp3,.m4a,.mp4,.mov,.mkv,.zip"
        />
        <button onClick={handleUpload} disabled={loading}>
          {loading ? "Processing..." : "Upload and Index"}
        </button>
      </div>
    </section>
  );
}
