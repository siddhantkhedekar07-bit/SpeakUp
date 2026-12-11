const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function analyzeSpeech({ topic, transcript, durationSec }) {
  let res;
  try {
    res = await fetch(`${API_URL}/api/analyze`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, transcript, durationSec }),
    });
  } catch {
    throw new Error("Can't reach the server. Make sure it's running (cd server && npm run dev).");
  }

  const data = await res.json().catch(() => ({}));

  if (res.status === 429) {
    throw new Error(data.error || "Daily analysis limit reached. Try again tomorrow.");
  }
  if (!res.ok) {
    throw new Error(data.error || "Analysis failed. Please try again.");
  }
  return data;
}
