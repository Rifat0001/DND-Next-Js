const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

const requests = new Map<string, number[]>();

// In-memory, so each server instance counts separately.
export function isRateLimited(key: string, now = Date.now()) {
  const recent = (requests.get(key) ?? []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    requests.set(key, recent);
    return true;
  }

  requests.set(key, [...recent, now]);
  return false;
}
