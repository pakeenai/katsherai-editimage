const KEY = "katsher-recents-touched";

export function touchRecent(title: string) {
  if (typeof window === "undefined" || !title) return;
  try {
    const raw = window.localStorage.getItem(KEY);
    const map: Record<string, number> = raw ? JSON.parse(raw) : {};
    map[title] = Date.now();
    window.localStorage.setItem(KEY, JSON.stringify(map));
  } catch {
    // localStorage unavailable; ignore
  }
}

export function loadRecentsTouches(): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}
