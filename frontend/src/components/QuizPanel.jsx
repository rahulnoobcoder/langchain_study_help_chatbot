import { useMemo, useState } from "react";

export default function QuizPanel({ sessionId, questions, evaluation, onGenerate, onEvaluate, loading }) {
  const [localAnswers, setLocalAnswers] = useState({});

  const hasQuestions = useMemo(() => questions && questions.length > 0, [questions]);

  function updateAnswer(id, value) {
    setLocalAnswers((prev) => ({ ...prev, [id]: value }));
  }

  async function handleEvaluate() {
    if (!hasQuestions) {
      return;
    }

    const answers = questions.map((question) => ({
      question_id: question.question_id,
      user_answer: localAnswers[question.question_id] || "",
    }));

    await onEvaluate(answers);
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Quiz Generator + Evaluator</h2>
        <button disabled={!sessionId || loading} onClick={() => onGenerate(5)}>
          Generate Quiz
        </button>
      </div>

      {!hasQuestions ? (
        <p className="empty">No quiz generated yet.</p>
      ) : (
        <div className="quiz-stack">
          {questions.map((question) => (
            <div key={question.question_id} className="quiz-item">
              <h4>{question.question}</h4>
              <textarea
                placeholder="Write your answer"
                value={localAnswers[question.question_id] || ""}
                onChange={(event) => updateAnswer(question.question_id, event.target.value)}
              />
            </div>
          ))}
          <button onClick={handleEvaluate} disabled={loading}>
            Evaluate Answers
          </button>
        </div>
      )}

      {evaluation ? (
        <div className="evaluation-box">
          <h3>
            Score: {evaluation.total_score} / {evaluation.max_score}
          </h3>
          <ul>
            {evaluation.results.map((item) => (
              <li key={item.question_id}>
                <strong>{item.question_id}</strong> | {item.score}/10 | {item.reasoning}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
