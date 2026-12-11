import { useEffect, useRef, useState } from "react";
import { getRandomTopic, CATEGORIES, DIFFICULTIES } from "../data/topics";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import { analyzeSpeech } from "../services/api";
import TopicCard from "../components/TopicCard";
import Timer from "../components/Timer";
import MicButton from "../components/MicButton";
import TranscriptBox from "../components/TranscriptBox";
import MetricCards from "../components/MetricCards";
import FeedbackCard from "../components/FeedbackCard";
import FollowUpCard from "../components/FollowUpCard";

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
  const [analysis, setAnalysis] = useState({ status: "idle" }); // idle | loading | done | error | empty
  const intervalRef = useRef(null);
  const remainingRef = useRef(remaining);
  remainingRef.current = remaining;
  const lastSessionRef = useRef(null); // { text, elapsed } for retries

  const { transcript, isListening, start, stop, reset, error, supported } =
    useSpeechRecognition();
  const transcriptRef = useRef(transcript);
  transcriptRef.current = transcript;

  const runAnalysis = async (text, elapsed) => {
    if (!text.trim()) {
      setAnalysis({ status: "empty" });
      return;
    }
    lastSessionRef.current = { text: text.trim(), elapsed };
    setAnalysis({ status: "loading" });
    try {
      const data = await analyzeSpeech({
        topic: topic?.text || "",
        transcript: text.trim(),
        durationSec: Math.max(1, Math.round(elapsed)),
      });
      setAnalysis({ status: "done", data });
    } catch (err) {
      setAnalysis({ status: "error", message: err.message });
    }
  };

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
        const elapsed = durationSec;
        setSessionElapsed(elapsed);
        setShowMetrics(true);
        runAnalysis(transcriptRef.current, elapsed);
      } else {
        setRemaining(r);
      }
    }, 1000);
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    const elapsed = durationSec - remainingRef.current;
    setSessionElapsed(elapsed);
    setTimerRunning(false);
    setShowMetrics(true);
    runAnalysis(transcriptRef.current, elapsed);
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
      setAnalysis({ status: "idle" });
      start();
      setTimerRunning(true);
    }
  };

  const handleRetry = () => {
    if (lastSessionRef.current) {
      const { text, elapsed } = lastSessionRef.current;
      setAnalysis({ status: "loading" });
      analyzeSpeech({
        topic: topic?.text || "",
        transcript: text,
        durationSec: Math.max(1, Math.round(elapsed)),
      })
        .then((data) => setAnalysis({ status: "done", data }))
        .catch((err) => setAnalysis({ status: "error", message: err.message }));
    }
  };

  const serverMetrics = analysis.status === "done" ? analysis.data.metrics : null;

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
          <>
            {serverMetrics ? (
              <MetricCards
                transcript={transcript}
                seconds={sessionElapsed}
                metrics={serverMetrics}
              />
            ) : (
              <MetricCards transcript={transcript} seconds={sessionElapsed} />
            )}

            {analysis.status === "loading" && (
              <p className="mic-status" style={{ color: "var(--teal-soft)" }}>
                ✨ Analyzing your speech…
              </p>
            )}

            {analysis.status === "empty" && (
              <div className="mic-error">No speech detected, try again.</div>
            )}

            {analysis.status === "error" && (
              <div className="mic-error">
                {analysis.message}
                <div style={{ marginTop: "0.8rem" }}>
                  <button className="btn btn--ghost" onClick={handleRetry}>
                    Try again
                  </button>
                </div>
              </div>
            )}

            {analysis.status === "done" && analysis.data.feedback && (
              <>
                <FeedbackCard metrics={analysis.data.metrics} feedback={analysis.data.feedback} />
                {analysis.data.feedback.follow_up_question && (
                  <FollowUpCard question={analysis.data.feedback.follow_up_question} />
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
