export async function request(path, body) {
  const options = body && { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) };
  let response;
  try {
    response = await fetch("/api" + path, { ...options, signal: AbortSignal.timeout(8000) });
  } catch {
    throw new Error("We got no answer. Check your connection and try again.");
  }
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(answer.error ?? "The restaurant doesn't answer right now. Please try again.");
  return answer;
}

export function newId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(12)), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export const show = (day, options) => new Date(day + "T00:00:00Z").toLocaleDateString("en-GB", { timeZone: "UTC", ...options });

/** The next days on which the restaurant is open. It is closed on Sundays and Mondays. */
export function openDays(count) {
  const days = [];
  const date = new Date();
  while (days.length < count) {
    date.setUTCDate(date.getUTCDate() + 1);
    if (date.getUTCDay() > 1) days.push(date.toISOString().slice(0, 10));
  }
  return days;
}
