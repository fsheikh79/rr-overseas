"use client";

import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { useHydrated } from "@/hooks/use-hydrated";

/**
 * Renders children into document.body (client only). Needed for fixed overlays
 * inside the header, whose backdrop-filter would otherwise contain them.
 */
export function Portal({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  return hydrated ? createPortal(children, document.body) : null;
}
