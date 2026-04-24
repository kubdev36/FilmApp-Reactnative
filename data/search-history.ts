import { useSyncExternalStore } from 'react';

let recentSearches = ['Stranger Things', 'Top 10', 'Netflix Series'];
let snapshot = [...recentSearches];
const listeners = new Set<() => void>();

function emitChange() {
  snapshot = [...recentSearches];
  listeners.forEach((listener) => listener());
}

export function addRecentSearch(query: string) {
  const cleanQuery = query.trim();

  if (!cleanQuery) {
    return;
  }

  recentSearches = [cleanQuery, ...recentSearches.filter((item) => item.toLowerCase() !== cleanQuery.toLowerCase())].slice(0, 6);
  emitChange();
}

export function removeRecentSearch(query: string) {
  recentSearches = recentSearches.filter((item) => item !== query);
  emitChange();
}

export function clearRecentSearches() {
  recentSearches = [];
  emitChange();
}

export function useRecentSearches() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => snapshot,
    () => snapshot
  );
}
