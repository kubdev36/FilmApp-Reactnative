import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSyncExternalStore } from 'react';

export type Profile = {
  id: string;
  name: string;
  color: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  kids: boolean;
};

let profilesState: Profile[] = [
  { id: 'bao', name: 'Bao', color: '#1f6feb', icon: 'person', kids: false },
  { id: 'kids', name: 'Kids', color: '#f59e0b', icon: 'child-care', kids: true },
  { id: 'guest', name: 'Guest', color: '#10b981', icon: 'sentiment-satisfied', kids: false },
  { id: 'add', name: 'Add', color: '#2d2d2d', icon: 'add', kids: false },
];

export const avatarColors = ['#1f6feb', '#f59e0b', '#10b981', '#d946ef', '#ef4444', '#6366f1'];
export const avatarIcons: Profile['icon'][] = ['person', 'child-care', 'sentiment-satisfied', 'sports-esports', 'movie', 'star'];

let activeProfileId = profilesState[0].id;
let snapshot = makeSnapshot();
const listeners = new Set<() => void>();

function getActiveProfile() {
  return profilesState.find((profile) => profile.id === activeProfileId) ?? profilesState[0];
}

function makeSnapshot() {
  return {
    activeProfile: getActiveProfile(),
    profiles: profilesState,
  };
}

function emitChange() {
  snapshot = makeSnapshot();
  listeners.forEach((listener) => listener());
}

export function setActiveProfile(id: string) {
  if (activeProfileId === id) {
    return;
  }

  activeProfileId = id;
  emitChange();
}

export function useActiveProfile() {
  return useProfiles().activeProfile;
}

export function useProfiles() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => snapshot,
    () => snapshot
  );
}

export function getProfileById(id: string | string[] | undefined) {
  const profileId = Array.isArray(id) ? id[0] : id;
  return profilesState.find((profile) => profile.id === profileId) ?? getActiveProfile();
}

export function updateProfile(id: string, update: Partial<Pick<Profile, 'name' | 'color' | 'icon' | 'kids'>>) {
  profilesState = profilesState.map((profile) => (profile.id === id ? { ...profile, ...update } : profile));
  emitChange();
}
