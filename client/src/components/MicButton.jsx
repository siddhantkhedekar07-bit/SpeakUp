export default function MicButton({ isListening, supported, onToggle }) {
  if (!supported) {
    return (
      <div className="mic-error" style={{ margin: "0 auto" }}>
        Speech recognition is not supported in this browser.
        Please try <strong>Google Chrome</strong> or Microsoft Edge.
      </div>
    );
  }

  return (
    <div className="mic-stage">
      <div className={`mic-glow ${isListening ? "mic-glow--live" : ""}`} />
      <button
        className={`mic-button ${isListening ? "mic-button--live" : ""}`}
        onClick={onToggle}
        aria-label={isListening ? "Stop recording" : "Start recording"}
      >
        🎙
      </button>
      {isListening && (
        <div className="waveform" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
      )}
    </div>
  );
}
