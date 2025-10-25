export const STORAGE_KEY_REQUESTS = "credit_social_requests";

export function loadRequests() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_REQUESTS);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Failed to load requests from storage", e);
    return null;
  }
}

export function saveRequests(list) {
  try {
    localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify(list));
  } catch (e) {
    console.warn("Failed to save requests to storage", e);
  }
}

export function appendRequest(req) {
  const cur = loadRequests() || [];
  cur.unshift(req);
  saveRequests(cur);
  return cur;
}
