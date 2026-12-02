"use client";

import { AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { Portal } from "@/components/ui/Portal";

const loadPanel = () => import("./SearchPanel");
const SearchPanel = dynamic(loadPanel, { ssr: false });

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
        onPointerEnter={() => void loadPanel()}
        onFocus={() => void loadPanel()}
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
