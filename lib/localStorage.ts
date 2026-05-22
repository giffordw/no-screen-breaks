const KEYS = {
  recentHistory: "v1_recent_history",
  favorites: "v1_favorites",
  tagPreferences: "v1_tag_preferences",
  doNotShow: "v1_do_not_show",
} as const;

const HISTORY_LIMIT = 10;

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function getRecentHistory(): string[] {
  return safeGet<string[]>(KEYS.recentHistory, []);
}

export function addToRecentHistory(id: string): void {
  const history = getRecentHistory().filter((h) => h !== id);
  history.push(id);
  safeSet(KEYS.recentHistory, history.slice(-HISTORY_LIMIT));
}

export function getFavorites(): string[] {
  return safeGet<string[]>(KEYS.favorites, []);
}

export function toggleFavorite(id: string): void {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
  safeSet(KEYS.favorites, next);
}

export function isFavorite(id: string): boolean {
  return getFavorites().includes(id);
}

export function getTagPreferences(): Record<string, number> {
  return safeGet<Record<string, number>>(KEYS.tagPreferences, {});
}

export function incrementTagPreference(tags: string[]): void {
  const prefs = getTagPreferences();
  for (const tag of tags) {
    prefs[tag] = (prefs[tag] ?? 0) + 1;
  }
  safeSet(KEYS.tagPreferences, prefs);
}

export function decrementTagPreference(tags: string[]): void {
  const prefs = getTagPreferences();
  for (const tag of tags) {
    prefs[tag] = (prefs[tag] ?? 0) - 1;
  }
  safeSet(KEYS.tagPreferences, prefs);
}

export function getDoNotShow(): string[] {
  return safeGet<string[]>(KEYS.doNotShow, []);
}

export function addToDoNotShow(id: string): void {
  const list = getDoNotShow();
  if (!list.includes(id)) {
    safeSet(KEYS.doNotShow, [...list, id]);
  }
}
