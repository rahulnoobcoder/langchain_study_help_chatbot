const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000/api";

async function parseJson(response) {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Request failed with status ${response.status}`);
  }
  return response.json();
}

export async function ingestFiles(files, sessionId) {
  const form = new FormData();
  files.forEach((file) => form.append("files", file));
  if (sessionId) {
    form.append("session_id", sessionId);
  }

  const response = await fetch(`${API_BASE}/ingest`, {
    method: "POST",
    body: form,
  });
  return parseJson(response);
}

export async function ingestUrl(url, sessionId, contentType = "auto") {
  const response = await fetch(`${API_BASE}/ingest-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, session_id: sessionId, content_type: contentType }),
  });
  return parseJson(response);
}

export async function fetchOverview(sessionId) {
  const response = await fetch(`${API_BASE}/sessions/${sessionId}/overview`);
  return parseJson(response);
}

export async function generateQuiz(sessionId, numQuestions = 5) {
  const response = await fetch(`${API_BASE}/quiz/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, num_questions: numQuestions }),
  });
  return parseJson(response);
}

export async function evaluateQuiz(sessionId, answers) {
  const response = await fetch(`${API_BASE}/quiz/evaluate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, answers }),
  });
  return parseJson(response);
}

export async function askChat(sessionId, question) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ session_id: sessionId, question }),
  });
  return parseJson(response);
}
