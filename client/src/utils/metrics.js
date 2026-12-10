export function countWords(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  return text.trim() ? words.length : 0;
}

export function calcWpm(text, seconds) {
  if (seconds <= 0) return 0;
  return Math.round((countWords(text) / seconds) * 60);
}

const FILLERS = ["um", "uh", "like", "you know", "basically", "actually", "so", "right", "i mean", "kind of", "sort of"];

// Whole-word, case-insensitive match on escaped filler phrases
export function countFillers(text) {
  const breakdown = {};
  let total = 0;
  for (const f of FILLERS) {
    const pattern = new RegExp(`(^|[^\\w'])${f.replace(/\s+/g, "\\s+")}([^\\w']|$)`, "gi");
    const matches = text.match(pattern);
    const count = matches ? matches.length : 0;
    if (count > 0) {
      breakdown[f] = count;
      total += count;
    }
  }
  return { total, breakdown };
}
