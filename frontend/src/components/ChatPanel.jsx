import { useState } from "react";

export default function ChatPanel({ sessionId, messages, onAsk, loading }) {
  const [question, setQuestion] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (!sessionId || !question.trim() || loading) {
      return;
    }
    await onAsk(question.trim());
    setQuestion("");
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>RAG Chat Assistant</h2>
        <span className="pill">Grounded</span>
      </div>

      <div className="chat-window">
        {messages.length === 0 ? (
          <p className="empty">Ask follow-up questions after ingesting your learning material.</p>
        ) : (
          messages.map((message, idx) => (
            <article key={`${message.role}-${idx}`} className={`chat-bubble ${message.role}`}>
              <h4>{message.role === "user" ? "You" : "Assistant"}</h4>
              <p>{message.content}</p>
              {message.sources?.length ? <small>Sources: {message.sources.join(", ")}</small> : null}
            </article>
          ))
        )}
      </div>

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask a question from your study material"
        />
        <button type="submit" disabled={!sessionId || loading}>
          Ask
        </button>
      </form>
    </section>
  );
}
