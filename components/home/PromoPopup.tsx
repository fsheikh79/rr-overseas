"use client";

import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, Gift, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Portal } from "@/components/ui/Portal";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import type { Banner } from "@/types";

/** Timed or exit-intent popup, shown at most once per browser session. */
export function PromoPopup({ banner }: { banner: Banner }) {
  const [open, setOpen] = useState(false);
  const storageKey = `rr-popup-${banner.id}`;

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {
      return;
    }
    const show = () => {
      try {
        sessionStorage.setItem(storageKey, "shown");
      } catch {
        /* ignore */
      }
      setOpen(true);
    };
    const trigger = banner.trigger ?? { type: "timed", delayMs: 15000 };
    if (trigger.type === "timed") {
      const id = window.setTimeout(show, trigger.delayMs);
      return () => window.clearTimeout(id);
    }
    const onMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) {
        document.removeEventListener("mouseout", onMouseOut);
        show();
      }
    };
    document.addEventListener("mouseout", onMouseOut);
    return () => document.removeEventListener("mouseout", onMouseOut);
  }, [banner.trigger, storageKey]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <Portal>
      <AnimatePresence>{open && <PopupDialog banner={banner} onClose={close} />}</AnimatePresence>
    </Portal>
  );
}

function PopupDialog({ banner, onClose }: { banner: Banner; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);

  return (
    <m.div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-forest/50 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <m.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
        aria-describedby="popup-desc"
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-md overflow-hidden rounded-card bg-cream text-center shadow-soft-lg"
      >
        <div className="bg-hero px-6 pt-8 pb-6">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-btn text-white shadow-soft">
            <Gift aria-hidden className="h-7 w-7" />
          </span>
          {banner.eyebrow && (
            <p className="mt-4 font-tagline text-lg text-gold-ink italic">{banner.eyebrow}</p>
          )}
          <h2 id="popup-title" className="mt-1 text-2xl sm:text-3xl">
            {banner.title}
          </h2>
        </div>
        <div className="px-6 pt-4 pb-7">
          {banner.subtitle && (
            <p id="popup-desc" className="text-ink/80">
              {banner.subtitle}
            </p>
          )}
          {banner.primaryCta && (
            <Link
              href={banner.primaryCta.href}
              onClick={onClose}
              className="btn-gold mt-6 px-7 py-3"
            >
              {banner.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={onClose}
            className="mt-3 block w-full text-sm text-muted underline-offset-2 hover:text-forest hover:underline"
          >
            No thanks
          </button>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 rounded-full bg-white/80 p-1.5 text-forest hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>
      </m.div>
    </m.div>
  );
}
