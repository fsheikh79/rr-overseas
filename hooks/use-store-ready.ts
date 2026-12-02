"use client";

import { useSyncExternalStore } from "react";

interface PersistApi {
  hasHydrated: () => boolean;
  onFinishHydration: (fn: () => void) => () => void;
}

/**
 * True once a persisted Zustand store has loaded from localStorage. Use it to
 * avoid flashing an "empty" state before saved data arrives (false on the server).
 */
export function useStoreReady(store: { persist: PersistApi }) {
  return useSyncExternalStore(
    (onChange) => store.persist.onFinishHydration(onChange),
    () => store.persist.hasHydrated(),
    () => false,
  );
}
