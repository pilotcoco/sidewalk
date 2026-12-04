import { useSyncExternalStore } from 'react';

export interface StateStore<T> {
  getSnapshot: () => T;
  subscribe: (listener: () => void) => () => void;
  update: (next: T | ((current: T) => T)) => void;
}
export type StorageAdapter = Pick<Storage, 'getItem' | 'setItem'>;

export function browserStorage(kind: 'localStorage' | 'sessionStorage'): StorageAdapter | undefined {
  try { return typeof window === 'undefined' ? undefined : window[kind]; }
  catch { return undefined; }
}

export function createStore<T>(initial: T, options?: {
  key: string;
  storage?: StorageAdapter;
  // Validate untrusted persisted data before it becomes application state.
  validate: (value: unknown) => value is T;
  migrate?: (value: unknown) => unknown;
}): StateStore<T> {
  let state = initial;
  try {
    const raw = options?.storage?.getItem(options.key);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      const data: unknown = options?.migrate ? options.migrate(parsed) : parsed;
      if (options?.validate(data)) state = data;
    }
  } catch { /* Corrupt or inaccessible storage falls back to a working in-memory state. */ }
  const listeners = new Set<() => void>();
  return {
    getSnapshot: () => state,
    subscribe: (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    update: (next) => {
      const updated = typeof next === 'function' ? (next as (current: T) => T)(state) : next;
      if (Object.is(updated, state)) return;
      state = updated;
      try { options?.storage?.setItem(options.key, JSON.stringify(state)); }
      catch { /* Storage quota/privacy settings must not break browsing. */ }
      listeners.forEach((listener) => listener());
    },
  };
}

export function useStore<T>(store: StateStore<T>) {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
