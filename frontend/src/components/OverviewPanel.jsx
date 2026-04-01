export default function OverviewPanel({ overview, onRefresh, loading }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Summary + Topic Extraction</h2>
        <button onClick={onRefresh} disabled={loading || !onRefresh}>
          Refresh Insight
        </button>
      </div>

      {!overview ? (
        <p className="empty">Upload learning material to generate summary, key topics, and recommendations.</p>
      ) : (
        <>
          <article className="summary-box">
            <h3>Structured Summary</h3>
            <p>{overview.summary}</p>
          </article>

          <div className="grid two-col">
            <article className="mini-card">
              <h3>Key Topics</h3>
              <ul>
                {overview.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>

            <article className="mini-card">
              <h3>Recommended Resources</h3>
              <ul>
                {overview.recommendations.map((url) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {url}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </>
      )}
    </section>
  );
}
