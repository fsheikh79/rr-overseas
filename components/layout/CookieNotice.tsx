"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "rr-cookie-consent";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const choose = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* storage unavailable: hide for this session only */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          className="fixed right-20 bottom-4 left-4 z-40 max-w-md rounded-card border border-gold/40 bg-white p-4 shadow-soft-lg sm:right-auto sm:bottom-6 sm:left-6"
        >
          <div className="flex gap-3">
            <Cookie aria-hidden className="h-6 w-6 shrink-0 text-gold-dark" />
            <div>
              <p className="text-sm text-ink">
                We use essential cookies and local storage to remember your cart, wishlist and
                preferences. See our{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-forest underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => choose("accepted")}
                  className="btn-green px-4 py-1.5"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => choose("declined")}
                  className="rounded-full border border-forest/30 px-4 py-1.5 text-sm font-semibold text-forest hover:bg-pale"
                >
                  Decline
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
