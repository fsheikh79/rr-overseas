"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useId, useRef, type ReactNode } from "react";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { cn } from "@/lib/utils";
import { Portal } from "./Portal";

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Slide-in side panel, or a centered modal. */
  variant?: "left" | "right" | "center";
  footer?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Accessible modal dialog / side drawer: portal, focus trap, Escape and backdrop close. */
export function Sheet(props: SheetProps) {
  return (
    <Portal>
      <AnimatePresence>{props.open && <SheetPanel {...props} />}</AnimatePresence>
    </Portal>
  );
}

function SheetPanel({
  onClose,
  title,
  variant = "right",
  footer,
  className,
  children,
}: SheetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  useFocusTrap(ref, true, onClose);

  const offscreen =
    variant === "center" ? { opacity: 0, y: 24 } : { x: variant === "left" ? "-100%" : "100%" };
  const onscreen = variant === "center" ? { opacity: 1, y: 0 } : { x: 0 };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] flex",
        variant === "center" && "items-end justify-center sm:items-center sm:p-6",
        variant === "right" && "justify-end",
      )}
    >
      <m.div
        aria-hidden
        className="absolute inset-0 bg-forest/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={reduceMotion ? { opacity: 0 } : offscreen}
        animate={reduceMotion ? { opacity: 1 } : onscreen}
        exit={reduceMotion ? { opacity: 0 } : offscreen}
        transition={{ type: "tween", duration: 0.25 }}
        className={cn(
          "relative flex max-h-full flex-col bg-cream shadow-soft-lg",
          variant === "center"
            ? "max-h-[92vh] w-full rounded-t-card sm:max-w-4xl sm:rounded-card"
            : "h-full w-[90%] max-w-md",
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 border-b border-gold/30 px-5 py-4">
          <h2 id={titleId} className="text-xl">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-forest hover:bg-pale"
            aria-label="Close"
          >
            <X aria-hidden className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">{children}</div>
        {footer && <div className="border-t border-gold/30 px-5 py-4">{footer}</div>}
      </m.div>
    </div>
  );
}
