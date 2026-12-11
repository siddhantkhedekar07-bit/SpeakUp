import { feedbackPrompt } from "../prompts/feedbackPrompt.js";

const GEMINI_URL = (model) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

function extractJson(text) {
  // Strip markdown fences if the model wraps the JSON
  const cleaned = text.replace(/```(?:json)?/gi, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) throw new Error("No JSON object found");
  return JSON.parse(cleaned.slice(start, end + 1));
}

async function callGemini(prompt, apiKey, model) {
  const res = await fetch(GEMINI_URL(model), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.4, responseMimeType: "application/json" },
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Gemini API error ${res.status}: ${body.slice(0, 200)}`);
  }

  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("Empty response from Gemini");
  return text;
}

export async function analyzeSpeech({ topic, transcript }) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

  const prompt = feedbackPrompt({ topic, transcript });

  // Try up to twice: parse failure on the first attempt triggers one retry
  let lastError;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const raw = await callGemini(prompt, apiKey, model);
      return extractJson(raw);
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error(`AI response could not be parsed: ${lastError.message}`);
}
