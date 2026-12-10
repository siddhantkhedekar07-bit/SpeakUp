import { useState, useRef, useCallback, useEffect } from "react";

const SpeechRecognitionAPI =
  typeof window !== "undefined"
    ? window.SpeechRecognition || window.webkitSpeechRecognition
    : null;

export default function useSpeechRecognition() {
  const [transcript, setTranscript] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState(null);
  const [supported] = useState(Boolean(SpeechRecognitionAPI));
  const recognitionRef = useRef(null);
  const shouldListenRef = useRef(false);
  // Text finalized in earlier sessions (survives auto-restarts)
  const baseTextRef = useRef("");
  // Finals seen in the current recognition session
  const sessionFinalsRef = useRef("");

  const buildTranscript = useCallback((interim) => {
    setTranscript((baseTextRef.current + sessionFinalsRef.current + interim).replace(/\s+/g, " ").trim());
  }, []);

  const start = useCallback(() => {
    if (!supported) return;
    setError(null);
    shouldListenRef.current = true;

    const rec = new SpeechRecognitionAPI();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    recognitionRef.current = rec;

    rec.onresult = (event) => {
      // event.results is cumulative for this session; rebuild each time
      let finals = "";
      let interim = "";
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) finals += res[0].transcript + " ";
        else interim += res[0].transcript;
      }
      sessionFinalsRef.current = finals;
      buildTranscript(interim);
    };

    rec.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        shouldListenRef.current = false;
        setIsListening(false);
        setError("microphone-denied");
      }
    };

    // Browser stops recognition after silence — auto-restart unless user stopped
    rec.onend = () => {
      if (shouldListenRef.current) {
        // Preserve finals from this session before the next one resets results
        baseTextRef.current += sessionFinalsRef.current;
        sessionFinalsRef.current = "";
        try {
          rec.start();
        } catch {
          /* already starting */
        }
      } else {
        // Fold last session finals into the transcript one final time
        baseTextRef.current += sessionFinalsRef.current;
        sessionFinalsRef.current = "";
        buildTranscript("");
        setIsListening(false);
      }
    };

    try {
      rec.start();
      setIsListening(true);
    } catch {
      setError("Could not start speech recognition.");
    }
  }, [supported, buildTranscript]);

  const stop = useCallback(() => {
    shouldListenRef.current = false;
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {
        /* already stopped */
      }
    }
    setIsListening(false);
  }, []);

  const reset = useCallback(() => {
    shouldListenRef.current = false;
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.abort();
      } catch {
        /* noop */
      }
    }
    baseTextRef.current = "";
    sessionFinalsRef.current = "";
    setTranscript("");
    setIsListening(false);
    setError(null);
  }, []);

  useEffect(() => () => reset(), [reset]);

  return { transcript, isListening, start, stop, reset, error, supported };
}
