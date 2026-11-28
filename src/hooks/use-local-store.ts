import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const cache = new Map<string, unknown>();

function read<T>(key: string, fallback: T): T {
  if (cache.has(key)) return cache.get(key) as T;
  try {
    const v = window.localStorage.getItem(key);
    const parsed = v ? (JSON.parse(v) as T) : fallback;
    cache.set(key, parsed);
    return parsed;
  } catch {
    return fallback;
  }
}

/** localStorage-backed state; renders the fallback on the server and first paint. */
export function useLocalStore<T>(key: string, fallback: T) {
  const value = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => read(key, fallback),
    () => fallback,
  );
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = read(key, fallback);
      const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      cache.set(key, v);
      try {
        window.localStorage.setItem(key, JSON.stringify(v));
      } catch {
        /* storage full or blocked */
      }
      listeners.forEach((l) => l());
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  );
  return [value, set] as const;
}

const EMPTY: string[] = [];
export const useBookmarks = () => useLocalStore<string[]>("atlas.bookmarks", EMPTY);
export const useRecent = () => useLocalStore<string[]>("atlas.recent", EMPTY);
