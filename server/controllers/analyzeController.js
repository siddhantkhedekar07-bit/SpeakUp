import { analyzeSpeech } from "../services/aiService.js";
import { countWords, calcWpm, countFillers } from "../utils/metrics.js";

const MAX_WORDS = 1500;

export async function analyze(req, res, next) {
  try {
    const { topic, transcript, durationSec } = req.body || {};

    if (typeof transcript !== "string" || !transcript.trim()) {
      return res.status(400).json({ error: "transcript must be a non-empty string" });
    }
    const wordCount = countWords(transcript);
    if (wordCount > MAX_WORDS) {
      return res.status(400).json({ error: `transcript is too long (max ${MAX_WORDS} words)` });
    }
    if (typeof durationSec !== "number" || !Number.isFinite(durationSec) || durationSec <= 0) {
      return res.status(400).json({ error: "durationSec must be a positive number" });
    }

    const { total: fillerCount, breakdown: fillerBreakdown } = countFillers(transcript);
    const wpm = calcWpm(transcript, durationSec);

    const feedback = await analyzeSpeech({
      topic: typeof topic === "string" ? topic : "",
      transcript: transcript.trim(),
    });

    res.json({
      metrics: { wordCount, wpm, fillerCount, fillerBreakdown },
      feedback,
    });
  } catch (err) {
    next(err);
  }
}
