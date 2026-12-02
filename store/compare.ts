import { create } from "zustand";
import { persist } from "zustand/middleware";
import { persistOptions } from "./persist";

export const COMPARE_LIMIT = 4;

interface CompareState {
  ids: string[];
  /** Returns false when the list is full and the product was not added. */
  toggle: (productId: string) => boolean;
  remove: (productId: string) => void;
  clear: () => void;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) => {
        const { ids } = get();
        if (ids.includes(id)) {
          set({ ids: ids.filter((x) => x !== id) });
          return true;
        }
        if (ids.length >= COMPARE_LIMIT) return false;
        set({ ids: [...ids, id] });
        return true;
      },
      remove: (id) => set((s) => ({ ids: s.ids.filter((x) => x !== id) })),
      clear: () => set({ ids: [] }),
    }),
    persistOptions<CompareState>("compare"),
  ),
);
