import { useSyncExternalStore } from 'react';

type RatingValue = 'liked' | 'disliked' | undefined;

type LibraryState = {
  downloads: Set<string>;
  reminders: Set<string>;
  ratings: Record<string, RatingValue>;
  smartDownloads: boolean;
  wifiOnly: boolean;
};

let libraryState: LibraryState = {
  downloads: new Set(['stranger-things', 'arcane']),
  reminders: new Set(['avatar']),
  ratings: {},
  smartDownloads: true,
  wifiOnly: true,
};

let snapshot = makeSnapshot();
const listeners = new Set<() => void>();

function makeSnapshot() {
  return {
    downloads: Array.from(libraryState.downloads),
    reminders: Array.from(libraryState.reminders),
    ratings: { ...libraryState.ratings },
    smartDownloads: libraryState.smartDownloads,
    wifiOnly: libraryState.wifiOnly,
  };
}

function emitChange() {
  snapshot = makeSnapshot();
  listeners.forEach((listener) => listener());
}

export function useLibrary() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => snapshot,
    () => snapshot
  );
}

export function isDownloaded(id: string) {
  return libraryState.downloads.has(id);
}

export function toggleDownload(id: string) {
  const downloads = new Set(libraryState.downloads);

  if (downloads.has(id)) {
    downloads.delete(id);
  } else {
    downloads.add(id);
  }

  libraryState = { ...libraryState, downloads };
  emitChange();
}

export function removeDownload(id: string) {
  if (!libraryState.downloads.has(id)) {
    return;
  }

  const downloads = new Set(libraryState.downloads);
  downloads.delete(id);
  libraryState = { ...libraryState, downloads };
  emitChange();
}

export function toggleSmartDownloads() {
  libraryState = { ...libraryState, smartDownloads: !libraryState.smartDownloads };
  emitChange();
}

export function toggleWifiOnly() {
  libraryState = { ...libraryState, wifiOnly: !libraryState.wifiOnly };
  emitChange();
}

export function isReminderSet(id: string) {
  return libraryState.reminders.has(id);
}

export function toggleReminder(id: string) {
  const reminders = new Set(libraryState.reminders);

  if (reminders.has(id)) {
    reminders.delete(id);
  } else {
    reminders.add(id);
  }

  libraryState = { ...libraryState, reminders };
  emitChange();
}

export function getRating(id: string) {
  return libraryState.ratings[id];
}

export function setRating(id: string, value: RatingValue) {
  const current = libraryState.ratings[id];
  const ratings = { ...libraryState.ratings };

  if (current === value || value === undefined) {
    delete ratings[id];
  } else {
    ratings[id] = value;
  }

  libraryState = { ...libraryState, ratings };
  emitChange();
}
