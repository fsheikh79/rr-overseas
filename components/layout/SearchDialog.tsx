"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Portal } from "@/components/ui/Portal";
import { useCurrency } from "@/hooks/use-currency";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { getCategoryBySlug, getFeaturedProducts, getProducts, getStartingPrice } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/images";
import { createProductSearch } from "@/lib/search";
import { cn } from "@/lib/utils";

const MAX_RESULTS = 6;

/** Search trigger button + instant-search modal (Ctrl/⌘+K). */
export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full p-2 text-forest hover:bg-pale"
        aria-label="Search products"
        aria-haspopup="dialog"
      >
        <Search className="h-5 w-5" />
      </button>
      <Portal>
        <AnimatePresence>{open && <SearchPanel onClose={close} />}</AnimatePresence>
      </Portal>
    </>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const { format } = useCurrency();
  const panelRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const listId = useId();
  const titleId = useId();
  useFocusTrap(panelRef, true, onClose);

  const fuse = useMemo(() => createProductSearch(getProducts()), []);
  const trimmed = query.trim();
  const results = useMemo(
    () =>
      trimmed
        ? fuse.search(trimmed, { limit: MAX_RESULTS }).map((r) => r.item)
        : getFeaturedProducts(4),
    [fuse, trimmed],
  );

  const go = (slug: string) => {
    onClose();
    router.push(`/products/${slug}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[activeIndex]) {
      e.preventDefault();
      go(results[activeIndex].slug);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-forest/40 px-4 pt-[10vh] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-2xl overflow-hidden rounded-card bg-white shadow-soft-lg"
      >
        <h2 id={titleId} className="sr-only">
          Search products
        </h2>
        <div className="flex items-center gap-3 border-b border-gold/30 px-4">
          <Search aria-hidden className="h-5 w-5 text-gold-dark" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyDown}
            placeholder="Search aloe gel, clay, hair oil…"
            className="h-14 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:appearance-none"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-activedescendant={results[activeIndex] ? `${listId}-${activeIndex}` : undefined}
            aria-autocomplete="list"
            aria-label="Search products"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted hover:bg-pale hover:text-forest"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          <p
            className="px-3 py-2 text-xs font-semibold tracking-wider text-muted uppercase"
            aria-live="polite"
          >
            {trimmed
              ? results.length
                ? `${results.length} result${results.length > 1 ? "s" : ""}`
                : `No products match “${trimmed}”`
              : "Popular products"}
          </p>
          <ul id={listId} role="listbox" aria-label="Search results">
            {results.map((p, i) => (
              <li key={p.id} id={`${listId}-${i}`} role="option" aria-selected={i === activeIndex}>
                <Link
                  href={`/products/${p.slug}`}
                  onClick={onClose}
                  onMouseEnter={() => setActiveIndex(i)}
                  tabIndex={-1}
                  className={cn(
                    "flex items-center gap-4 rounded-lg px-3 py-2.5",
                    i === activeIndex && "bg-pale",
                  )}
                >
                  <Image
                    src={p.images[0].src}
                    alt=""
                    width={56}
                    height={56}
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-forest">{p.name}</span>
                    <span className="block truncate text-xs text-muted">
                      {getCategoryBySlug(p.categorySlug)?.name}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-gold-dark">
                    from {format(getStartingPrice(p))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}
