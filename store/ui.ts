import { create } from "zustand";

interface UiState {
  /** Product shown in the quick-view modal, if any. */
  quickViewId: string | null;
  cartOpen: boolean;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  setCartOpen: (open: boolean) => void;
}

/** Ephemeral UI state shared across the tree (not persisted). */
export const useUiStore = create<UiState>()((set) => ({
  quickViewId: null,
  cartOpen: false,
  openQuickView: (quickViewId) => set({ quickViewId }),
  closeQuickView: () => set({ quickViewId: null }),
  setCartOpen: (cartOpen) => set({ cartOpen }),
}));
