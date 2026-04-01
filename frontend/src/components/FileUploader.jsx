import { useRef, useState } from "react";

export default function FileUploader({ onUpload, onUploadUrl, loading, sessionId, lastIngest }) {
  const inputRef = useRef(null);
  const [urlValue, setUrlValue] = useState("");
  const [urlType, setUrlType] = useState("auto");

  async function handleUpload() {
    if (!inputRef.current?.files?.length || loading) {
      return;
    }

    const files = Array.from(inputRef.current.files);
    await onUpload(files);
    inputRef.current.value = "";
  }

  async function handleUrlUpload() {
    const cleanUrl = urlValue.trim();
    if (!cleanUrl || loading) {
      return;
    }
    await onUploadUrl(cleanUrl, urlType);
    setUrlValue("");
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

      <div className="url-controls">
        <select value={urlType} onChange={(event) => setUrlType(event.target.value)}>
          <option value="auto">Auto Detect</option>
          <option value="video">Video URL</option>
          <option value="audio">Audio URL</option>
          <option value="pdf">PDF URL</option>
          <option value="image">Image URL</option>
          <option value="zip">ZIP URL</option>
          <option value="text">Text/Webpage URL</option>
        </select>
        <input
          type="url"
          value={urlValue}
          onChange={(event) => setUrlValue(event.target.value)}
          placeholder="Paste source URL (article/PDF/YouTube/video/audio)"
        />
        <button onClick={handleUrlUpload} disabled={loading || !urlValue.trim()}>
          Ingest URL
        </button>
      </div>

      {lastIngest ? (
        <div className="ingest-report">
          <p>
            Indexed <strong>{lastIngest.chunks_indexed}</strong> chunks from <strong>{lastIngest.files_processed}</strong>{" "}
            processed file entries.
          </p>
          {lastIngest.warnings?.length ? (
            <ul className="warning-list">
              {lastIngest.warnings.map((warning, index) => (
                <li key={`${warning}-${index}`}>{warning}</li>
              ))}
            </ul>
          ) : (
            <p className="subtle">No extraction warnings detected in the latest upload.</p>
          )}
        </div>
      ) : null}
    </section>
  );
}
