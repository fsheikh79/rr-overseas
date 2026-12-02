"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getMainNav } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/types";

export function isActivePath(pathname: string, href: string) {
  const base = href.split(/[?#]/)[0];
  return base === "/" ? pathname === "/" : pathname.startsWith(base);
}

export function DesktopNav() {
  const nav = getMainNav();
  const pathname = usePathname();
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Close on outside click, Escape and route change.
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenLabel(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenLabel(null);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  useEffect(() => setOpenLabel(null), [pathname]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center">
        {nav.map((item) => (
          <NavItem
            key={item.label}
            item={item}
            active={isActivePath(pathname, item.href)}
            open={openLabel === item.label}
            setOpen={(o) => setOpenLabel(o ? item.label : null)}
          />
        ))}
      </ul>
    </nav>
  );
}

interface NavItemProps {
  item: NavLink;
  active: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
}

function NavItem({ item, active, open, setOpen }: NavItemProps) {
  const pillClass = cn(
    "flex items-center gap-1 rounded-full px-2 py-2 text-[0.8rem] font-medium whitespace-nowrap transition-colors",
    active ? "bg-gold-btn text-white shadow-soft" : "text-forest hover:bg-pale",
  );

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} className={pillClass} aria-current={active ? "page" : undefined}>
          {item.label}
        </Link>
      </li>
    );
  }

  const menuId = `menu-${item.label.toLowerCase().replace(/[^a-z]+/g, "-")}`;

  return (
    <li className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className={pillClass}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          className={cn("h-4 w-4 transition-transform", open && "rotate-180")}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-3"
          >
            <ul className="rounded-card border border-gold/30 bg-white p-2 shadow-soft-lg">
              {item.children.map((child) => (
                <li key={child.href + child.label}>
                  <Link
                    href={child.href}
                    className="block rounded-lg px-3 py-2.5 hover:bg-pale focus-visible:bg-pale"
                  >
                    <span className="block text-sm font-semibold text-forest">{child.label}</span>
                    {child.description && (
                      <span className="mt-0.5 block text-xs text-muted">{child.description}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
