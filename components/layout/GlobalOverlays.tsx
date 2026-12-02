"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useUiStore } from "@/store/ui";

const MiniCart = dynamic(() => import("@/components/cart/MiniCart"), { ssr: false });
const QuickViewModal = dynamic(() => import("@/components/product/QuickViewModal"), {
  ssr: false,
});

/**
 * Mounts the mini-cart and quick-view overlays the first time they are
 * opened, so their code isn't part of the initial page load.
 */
export function GlobalOverlays() {
  const cartOpen = useUiStore((s) => s.cartOpen);
  const quickViewId = useUiStore((s) => s.quickViewId);
  const [cartUsed, setCartUsed] = useState(false);
  const [quickViewUsed, setQuickViewUsed] = useState(false);
  if (cartOpen && !cartUsed) setCartUsed(true);
  if (quickViewId && !quickViewUsed) setQuickViewUsed(true);
  return (
    <>
      {cartUsed && <MiniCart />}
      {quickViewUsed && <QuickViewModal />}
    </>
  );
}
