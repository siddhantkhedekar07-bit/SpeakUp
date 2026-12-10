import { useEffect, useRef, useState } from "react";
import { getRandomTopic, CATEGORIES, DIFFICULTIES } from "../data/topics";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import TopicCard from "../components/TopicCard";
import Timer from "../components/Timer";
import MicButton from "../components/MicButton";
import TranscriptBox from "../components/TranscriptBox";
import MetricCards from "../components/MetricCards";

const DURATIONS = [1, 2, 3, 5, 10];

export default function Practice() {
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [topic, setTopic] = useState(null);
  const [durationMin, setDurationMin] = useState(2);
  const durationSec = durationMin * 60;
  const [remaining, setRemaining] = useState(durationSec);
  const [timerRunning, setTimerRunning] = useState(false);
  const [sessionElapsed, setSessionElapsed] = useState(0);
  const [showMetrics, setShowMetrics] = useState(false);
  const intervalRef = useRef(null);
  const remainingRef = useRef(remaining);
  remainingRef.current = remaining;

  const { transcript, isListening, start, stop, reset, error, supported } =
    useSpeechRecognition();

  // Countdown ticks while running; auto-finish at 00:00
  useEffect(() => {
    if (!timerRunning) return;
    intervalRef.current = setInterval(() => {
      const r = remainingRef.current - 1;
      if (r <= 0) {
        clearInterval(intervalRef.current);
        setRemaining(0);
        setTimerRunning(false);
        stop();
        setSessionElapsed(durationSec);
        setShowMetrics(true);
      } else {
        setRemaining(r);
      }
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [timerRunning, durationSec, stop]);

  const handleGetTopic = () => {
    setTopic(getRandomTopic(category, difficulty));
  };

  const handleDurationChange = (min) => {
    if (!DURATIONS.includes(min)) return;
    setDurationMin(min);
    setRemaining(min * 60);
    setSessionElapsed(0);
  };

  const handleTimerStart = () => setTimerRunning(true);
  const handleTimerStop = () => setTimerRunning(false);
  const handleTimerReset = () => {
    setTimerRunning(false);
    setRemaining(durationSec);
  };

  const endSession = () => {
    // Freeze elapsed time = selected duration minus remaining
    setSessionElapsed(durationSec - remainingRef.current);
    setTimerRunning(false);
    setShowMetrics(true);
  };

  const handleMicToggle = () => {
    if (isListening) {
      stop();
      endSession();
    } else {
      reset();
      setRemaining(durationSec);
      setSessionElapsed(0);
      setShowMetrics(false);
      start();
      setTimerRunning(true);
    }
  };

  return (
    <div className="page stage">
      <div className="stage__floor" />
      <div className="stage__content">
        <header className="stage__header">
          <h1>
            The <em>Spotlight</em> is on you
          </h1>
          <p>Grab a topic, press record, and speak until the clock hits zero.</p>
        </header>

        <div className="filters">
          <label htmlFor="cat">Category</label>
          <select id="cat" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <label htmlFor="diff">Difficulty</label>
          <select id="diff" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="">All</option>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d[0].toUpperCase() + d.slice(1)}</option>
            ))}
          </select>
          <button className="btn btn--amber" onClick={handleGetTopic}>
            Get Topic 🎲
          </button>
        </div>

        <div className="topic-wrap">
          <TopicCard topic={topic} />
        </div>

        <Timer
          durationMin={durationMin}
          onDurationChange={handleDurationChange}
          remaining={remaining}
          running={timerRunning}
          controlsDisabled={timerRunning || isListening}
          onStart={handleTimerStart}
          onStop={handleTimerStop}
          onReset={handleTimerReset}
        />

        {error === "microphone-denied" && (
          <div className="mic-error">
            Microphone access was denied. Please allow mic permission in your
            browser and try again.
          </div>
        )}
        {typeof error === "string" && error !== "microphone-denied" && (
          <div className="mic-error">{error}</div>
        )}

        <MicButton
          isListening={isListening}
          supported={supported}
          onToggle={handleMicToggle}
        />

        <p className="mic-status mic-status--live" style={{ visibility: isListening ? "visible" : "hidden" }}>
          ● Recording — speak now
        </p>
        <p className="mic-hint" style={{ visibility: isListening ? "visible" : "hidden" }}>
          Tap the mic to start speaking
        </p>

        <TranscriptBox transcript={transcript} />

        {showMetrics && !isListening && (
          <MetricCards transcript={transcript} seconds={sessionElapsed} />
        )}
      </div>
    </div>
  );
}
