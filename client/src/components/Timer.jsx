const DURATIONS = [1, 2, 3, 5, 10];

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function Timer({
  durationMin,
  onDurationChange,
  remaining,
  running,
  controlsDisabled,
  onStart,
  onStop,
  onReset,
}) {
  const btnStyle = { padding: "0.3rem 0.9rem", fontSize: "0.85rem" };
  const warning = running && remaining <= 10 && remaining > 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.75rem" }}>
      <div className={`timer ${running ? "timer--running" : ""} ${warning ? "timer--warning" : ""}`}>
        <span className="timer__dot" />
        <span>{formatTime(remaining)}</span>
        {!running ? (
          <button className="btn btn--ghost" style={btnStyle} onClick={onStart}>Start</button>
        ) : (
          <button className="btn btn--ghost" style={btnStyle} onClick={onStop}>Stop</button>
        )}
        <button className="btn btn--ghost" style={btnStyle} onClick={onReset}>Reset</button>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
        <label htmlFor="duration" style={{ fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-dim)" }}>
          Duration
        </label>
        <select
          id="duration"
          value={durationMin}
          disabled={controlsDisabled}
          onChange={(e) => onDurationChange(Number(e.target.value))}
          style={{
            background: "var(--panel)",
            color: "var(--text)",
            border: "1px solid var(--border)",
            borderRadius: "999px",
            padding: "0.4rem 1rem",
            fontFamily: "inherit",
            fontSize: "0.9rem",
          }}
        >
          {DURATIONS.map((d) => (
            <option key={d} value={d}>{d} min</option>
          ))}
        </select>
      </div>
    </div>
  );
}
