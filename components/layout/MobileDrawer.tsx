"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  GitCompareArrows,
  Heart,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Portal } from "@/components/ui/Portal";
import { siteConfig } from "@/config/site";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { getMainNav } from "@/lib/data";
import { cn } from "@/lib/utils";
import { CurrencySwitcher } from "./CurrencySwitcher";
import { isActivePath } from "./DesktopNav";
import { useHeaderCounts } from "./HeaderActions";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full p-2 text-forest hover:bg-pale xl:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-drawer"
      >
        <Menu className="h-6 w-6" />
      </button>
      <Portal>
        <AnimatePresence>
          {open && <DrawerPanel onClose={close} pathname={pathname} />}
        </AnimatePresence>
      </Portal>
    </>
  );
}

function DrawerPanel({ onClose, pathname }: { onClose: () => void; pathname: string }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [expanded, setExpanded] = useState<string | null>(null);
  const counts = useHeaderCounts();
  useFocusTrap(panelRef, true, onClose);

  return (
    <div className="fixed inset-0 z-[60] xl:hidden">
      <motion.div
        className="absolute inset-0 bg-forest/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        id="mobile-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        initial={reduceMotion ? { opacity: 0 } : { x: "100%" }}
        animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
        exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
        transition={{ type: "tween", duration: 0.28 }}
        className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-cream shadow-soft-lg"
      >
        <div className="flex items-center justify-between border-b border-gold/30 px-4 py-3">
          <Logo className="origin-left scale-90" />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-forest hover:bg-pale"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1">
            {getMainNav().map((item) => {
              const active = isActivePath(pathname, item.href);
              const isOpen = expanded === item.label;
              const itemClass = cn(
                "flex w-full items-center justify-between rounded-full px-4 py-3 text-left font-medium",
                active ? "bg-gold-btn text-white" : "text-forest hover:bg-pale",
              );
              if (!item.children) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={itemClass}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              const subId = `m-sub-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className={itemClass}
                    aria-expanded={isOpen}
                    aria-controls={subId}
                    onClick={() => setExpanded(isOpen ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
                    />
                  </button>
                  {isOpen && (
                    <ul
                      id={subId}
                      className="mt-1 mb-2 ml-4 space-y-0.5 border-l border-gold/40 pl-3"
                    >
                      {item.children.map((child) => (
                        <li key={child.href + child.label}>
                          <Link
                            href={child.href}
                            className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-pale"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-2">
            <Link
              href="/wishlist"
              className="flex items-center gap-2 rounded-card bg-white px-3 py-3 text-sm text-forest shadow-soft"
            >
              <Heart aria-hidden className="h-4 w-4 text-gold-dark" /> Wishlist ({counts.wishlist})
            </Link>
            <Link
              href="/compare"
              className="flex items-center gap-2 rounded-card bg-white px-3 py-3 text-sm text-forest shadow-soft"
            >
              <GitCompareArrows aria-hidden className="h-4 w-4 text-gold-dark" /> Compare (
              {counts.compare})
            </Link>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-card bg-white px-4 py-3 shadow-soft">
            <span className="text-sm text-forest">Currency</span>
            <CurrencySwitcher />
          </div>
        </nav>

        <div className="space-y-3 border-t border-gold/30 px-4 py-4">
          <Link href="/contact" className="btn-gold w-full">
            Get a Quote <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
          <div className="flex flex-col gap-1.5 text-sm text-muted">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-2 hover:text-forest"
            >
              <Mail aria-hidden className="h-4 w-4 text-gold-dark" /> {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="flex items-center gap-2 hover:text-forest">
              <Phone aria-hidden className="h-4 w-4 text-gold-dark" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
