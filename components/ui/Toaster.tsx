"use client";

import { AnimatePresence, m } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import Link from "next/link";
import { useToastStore } from "@/store/toast";

const icons = { success: CheckCircle2, info: Info, warning: AlertCircle };

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed inset-x-0 top-24 z-[80] flex flex-col items-center gap-2 px-4 sm:top-auto sm:right-6 sm:bottom-24 sm:left-auto sm:items-end"
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => {
          const Icon = icons[t.tone];
          return (
            <m.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-card border border-gold/40 bg-white px-4 py-3 shadow-soft-lg"
            >
              <Icon
                aria-hidden
                className={
                  t.tone === "warning"
                    ? "h-5 w-5 shrink-0 text-gold-ink"
                    : "h-5 w-5 shrink-0 text-leaf"
                }
              />
              <p className="flex-1 text-sm text-ink">{t.message}</p>
              {t.action && (
                <Link
                  href={t.action.href}
                  className="text-sm font-semibold text-forest underline underline-offset-2"
                >
                  {t.action.label}
                </Link>
              )}
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className="rounded-full p-1 text-muted hover:bg-pale"
              >
                <X className="h-4 w-4" />
              </button>
            </m.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
