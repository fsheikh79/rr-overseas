"use client";

import { useEffect } from "react";
import { useCartStore } from "./cart";
import { useCompareStore } from "./compare";
import { useCurrencyStore } from "./currency";
import { useOrdersStore } from "./orders";
import { useRecentlyViewedStore } from "./recently-viewed";
import { useWishlistStore } from "./wishlist";

/** Rehydrates all persisted stores from localStorage after the first client render. */
export function StoreHydrator() {
  useEffect(() => {
    void useCartStore.persist.rehydrate();
    void useWishlistStore.persist.rehydrate();
    void useCompareStore.persist.rehydrate();
    void useCurrencyStore.persist.rehydrate();
    void useRecentlyViewedStore.persist.rehydrate();
    void useOrdersStore.persist.rehydrate();
  }, []);
  return null;
}
