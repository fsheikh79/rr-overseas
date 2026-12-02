import { create } from "zustand";
import { persist } from "zustand/middleware";
import { persistOptions } from "./persist";

const MAX_RECENT = 8;

interface RecentlyViewedState {
  ids: string[];
  add: (productId: string) => void;
  clear: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      ids: [],
      add: (id) =>
        set((s) => ({ ids: [id, ...s.ids.filter((x) => x !== id)].slice(0, MAX_RECENT) })),
      clear: () => set({ ids: [] }),
    }),
    persistOptions<RecentlyViewedState>("recently-viewed"),
  ),
);
