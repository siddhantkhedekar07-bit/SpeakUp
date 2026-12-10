import { countWords, calcWpm, countFillers } from "../utils/metrics";

export default function MetricCards({ transcript, seconds }) {
  const words = countWords(transcript);
  const wpm = calcWpm(transcript, seconds);
  const { total, breakdown } = countFillers(transcript);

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
        <div className="metric-card__value">{total}</div>
        <div className="metric-card__label">Fillers</div>
        {total > 0 && (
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
