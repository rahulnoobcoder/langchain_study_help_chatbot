import { useState } from "react";

import { askChat, evaluateQuiz, fetchOverview, generateQuiz, ingestFiles, ingestUrl } from "./api";
import ChatPanel from "./components/ChatPanel";
import FileUploader from "./components/FileUploader";
import OverviewPanel from "./components/OverviewPanel";
import QuizPanel from "./components/QuizPanel";

export default function App() {
  const [sessionId, setSessionId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastIngest, setLastIngest] = useState(null);
  const [overview, setOverview] = useState(null);
  const [quiz, setQuiz] = useState([]);
  const [evaluation, setEvaluation] = useState(null);
  const [messages, setMessages] = useState([]);

  async function withLoading(task) {
    try {
      setLoading(true);
      setError("");
      await task();
    } catch (err) {
      setError(err.message || "Unexpected error occurred");
    } finally {
      setLoading(false);
    }
  }

  function attachSession(nextSessionId) {
    if (!sessionId) {
      setSessionId(nextSessionId);
    }
    return nextSessionId || sessionId;
  }

  async function handleUpload(files) {
    await withLoading(async () => {
      const result = await ingestFiles(files, sessionId || undefined);
      setLastIngest(result);
      const resolvedSession = attachSession(result.session_id);
      const insight = await fetchOverview(resolvedSession);
      setOverview(insight);
    });
  }

  async function handleUploadUrl(url, contentType) {
    await withLoading(async () => {
      const result = await ingestUrl(url, sessionId || undefined, contentType || "auto");
      setLastIngest(result);
      const resolvedSession = attachSession(result.session_id);
      const insight = await fetchOverview(resolvedSession);
      setOverview(insight);
    });
  }

  async function handleRefreshOverview() {
    if (!sessionId) {
      return;
    }
    await withLoading(async () => {
      const insight = await fetchOverview(sessionId);
      setOverview(insight);
    });
  }

  async function handleGenerateQuiz(numQuestions) {
    if (!sessionId) {
      return;
    }
    await withLoading(async () => {
      const result = await generateQuiz(sessionId, numQuestions);
      setQuiz(result.questions || []);
      setEvaluation(null);
    });
  }

  async function handleEvaluateQuiz(answers) {
    if (!sessionId) {
      return;
    }
    await withLoading(async () => {
      const result = await evaluateQuiz(sessionId, answers);
      setEvaluation(result);
    });
  }

  async function handleAsk(question) {
    if (!sessionId) {
      return;
    }
    setMessages((prev) => [...prev, { role: "user", content: question }]);

    await withLoading(async () => {
      const response = await askChat(sessionId, question);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.answer,
          sources: response.sources,
        },
      ]);
    });
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <p className="eyebrow">Personalized Study Assistant AI</p>
        <h1>Learn from any content format with local-first AI workflows</h1>
        <p>
          Ingest files, generate structured summaries, extract key topics, build quizzes, evaluate answers, and ask grounded
          follow-up questions.
        </p>
      </header>

      {error ? <div className="error-banner">{error}</div> : null}

      <main className="layout-grid">
        <FileUploader
          onUpload={handleUpload}
          onUploadUrl={handleUploadUrl}
          loading={loading}
          sessionId={sessionId}
          lastIngest={lastIngest}
        />
        <OverviewPanel overview={overview} onRefresh={handleRefreshOverview} loading={loading} />
        <QuizPanel
          sessionId={sessionId}
          questions={quiz}
          evaluation={evaluation}
          onGenerate={handleGenerateQuiz}
          onEvaluate={handleEvaluateQuiz}
          loading={loading}
        />
        <ChatPanel sessionId={sessionId} messages={messages} onAsk={handleAsk} loading={loading} />
      </main>
    </div>
  );
}
