"use client";

import { useCartStore } from "@/store/cart";
import { useUiStore } from "@/store/ui";

/** Adds packs to the cart and opens the mini-cart so the visitor sees it. */
export function useAddToCart() {
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useUiStore((s) => s.setCartOpen);
  return (productId: string, variantId: string, quantity: number) => {
    addItem(productId, variantId, quantity);
    setCartOpen(true);
  };
}
