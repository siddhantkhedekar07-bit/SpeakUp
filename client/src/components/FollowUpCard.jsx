import { useRef, useState } from "react";

export default function FollowUpCard({ question }) {
  const [speaking, setSpeaking] = useState(false);
  const utteranceRef = useRef(null);

  const handleReadAloud = () => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(question);
    utterance.lang = "en-US";
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    utteranceRef.current = utterance;
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <div className="followup-card">
      <p className="followup-card__label">Follow-up question</p>
      <p className="followup-card__question">“{question}”</p>
      {speaking ? (
        <button className="btn btn--ghost" onClick={handleStop}>
          ■ Stop
        </button>
      ) : (
        <button className="btn btn--amber" onClick={handleReadAloud}>
          🔊 Read aloud
        </button>
      )}
    </div>
  );
}
