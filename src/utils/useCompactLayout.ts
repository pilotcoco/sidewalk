import { useSyncExternalStore } from 'react';

const query = '(max-width: 1100px)';
const subscribe = (listener: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
};
const snapshot = () => window.matchMedia(query).matches;
export function useCompactLayout() { return useSyncExternalStore(subscribe, snapshot, () => false); }
