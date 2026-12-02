import { createJSONStorage, type PersistOptions } from "zustand/middleware";

/**
 * Shared persist options. `skipHydration` keeps the server render and the
 * first client render identical; <StoreHydrator /> rehydrates after mount.
 */
export function persistOptions<T>(name: string): PersistOptions<T, Partial<T>> {
  return {
    name: `rr-${name}`,
    storage: createJSONStorage(() => localStorage),
    skipHydration: true,
    version: 1,
  };
}
