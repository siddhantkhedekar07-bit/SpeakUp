import { countWords, calcWpm, countFillers } from "../utils/metrics";

export default function MetricCards({ transcript, seconds, metrics }) {
  // Prefer server-computed metrics when available
  const words = metrics?.wordCount ?? countWords(transcript);
  const wpm = metrics?.wpm ?? calcWpm(transcript, seconds);
  const fillerCount = metrics?.fillerCount ?? countFillers(transcript).total;
  const breakdown = metrics?.fillerBreakdown ?? countFillers(transcript).breakdown;

  return (
    <div className="metrics">
      <div className="metric-card">
        <div className="metric-card__value">{words}</div>
        <div className="metric-card__label">Words</div>
      </div>
      <div className="metric-card">
        <div className="metric-card__value">{wpm}</div>
        <div className="metric-card__label">WPM</div>
      </div>
      <div className="metric-card">
        <div className="metric-card__value">{fillerCount}</div>
        <div className="metric-card__label">Fillers</div>
        {fillerCount > 0 && (
          <div className="metric-card__sub">
            {Object.entries(breakdown).map(([word, count]) => (
              <span key={word}>
                {word}: {count}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="metric-card">
        <div className="metric-card__value" style={{ fontSize: "1.2rem", paddingTop: "0.5rem" }}>
          {seconds}s
        </div>
        <div className="metric-card__label">Duration</div>
      </div>
    </div>
  );
}
