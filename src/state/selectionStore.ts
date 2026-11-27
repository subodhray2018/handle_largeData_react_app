import { createContext, useContext, useSyncExternalStore } from 'react';

/**
 * Tiny external store for "which id is selected".
 *
 * Each row subscribes to one boolean ("am I the selected one?"). React compares
 * snapshots, so on a click only the previously-selected row and the newly-selected
 * row re-render. The screen and the list never re-render.
 */
export interface SelectionStore {
  get: () => number | null;
  set: (id: number | null) => void;
  subscribe: (listener: () => void) => () => void;
}

export function createSelectionStore(initial: number | null = null): SelectionStore {
  let selected = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => selected,
    set: (id) => {
      if (id === selected) return;
      selected = id;
      listeners.forEach((l) => l());
    },
    subscribe: (l) => {
      listeners.add(l);
      return () => {
        listeners.delete(l);
      };
    },
  };
}

export const SelectionStoreContext = createContext<SelectionStore | null>(null);

export function useSelectionStore(): SelectionStore {
  const store = useContext(SelectionStoreContext);
  if (!store) throw new Error('SelectionStoreContext.Provider is missing');
  return store;
}

/** Re-renders only when this id's selected-ness flips. */
export function useIsSelected(id: number): boolean {
  const store = useSelectionStore();
  return useSyncExternalStore(store.subscribe, () => store.get() === id);
}

/** Subscribes to the current selected id (use in small leaf components only). */
export function useSelectedId(): number | null {
  const store = useSelectionStore();
  return useSyncExternalStore(store.subscribe, store.get);
}
