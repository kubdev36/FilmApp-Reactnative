import { useSyncExternalStore } from 'react';

let watchlist = new Set<string>(['stranger-things', 'wednesday', 'arcane']);
let watchlistSnapshot = Array.from(watchlist);
const listeners = new Set<() => void>();

function emitChange() {
  watchlistSnapshot = Array.from(watchlist);
  listeners.forEach((listener) => listener());
}

export function addToWatchlist(id: string) {
  if (watchlist.has(id)) {
    return;
  }

  watchlist = new Set(watchlist).add(id);
  emitChange();
}

export function removeFromWatchlist(id: string) {
  if (!watchlist.has(id)) {
    return;
  }

  const next = new Set(watchlist);
  next.delete(id);
  watchlist = next;
  emitChange();
}

export function toggleWatchlist(id: string) {
  if (watchlist.has(id)) {
    removeFromWatchlist(id);
    return;
  }

  addToWatchlist(id);
}

export function isInWatchlist(id: string) {
  return watchlist.has(id);
}

export function useWatchlistIds() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => watchlistSnapshot,
    () => watchlistSnapshot
  );
}
