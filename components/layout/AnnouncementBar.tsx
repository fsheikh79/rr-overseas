"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Globe, Mail, MapPin, Pause, Phone, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { getActiveAnnouncements } from "@/lib/data";
import { CurrencySwitcher } from "./CurrencySwitcher";

const ROTATE_MS = 5000;

export function AnnouncementBar() {
  const announcements = getActiveAnnouncements();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const canRotate = announcements.length > 1;

  useEffect(() => {
    if (!canRotate || paused || hovered) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % announcements.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [canRotate, paused, hovered, announcements.length]);

  const current = announcements[index];

  return (
    <div className="bg-green-band text-white" role="region" aria-label="Announcements and contact">
      <div className="mx-auto flex h-10 max-w-site items-center gap-4 px-4 text-xs sm:px-6 sm:text-[0.8rem] lg:px-8">
        <ul className="hidden shrink-0 items-center gap-5 lg:flex">
          <li>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-1.5 hover:text-gold-light"
            >
              <Mail aria-hidden className="h-3.5 w-3.5 text-gold-light" />
              {siteConfig.email}
            </a>
          </li>
          <li>
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-1.5 hover:text-gold-light"
            >
              <Phone aria-hidden className="h-3.5 w-3.5 text-gold-light" />
              {siteConfig.phone}
            </a>
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin aria-hidden className="h-3.5 w-3.5 text-gold-light" />
            {siteConfig.location}
          </li>
        </ul>

        <div
          className="relative flex h-full min-w-0 flex-1 items-center justify-center overflow-hidden"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          {current && (
            <AnimatePresence mode="wait" initial={false}>
              <m.p
                key={current.id}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="min-w-0 truncate text-center"
              >
                {current.href ? (
                  <Link
                    href={current.href}
                    className="block truncate py-1 underline-offset-2 hover:underline"
                  >
                    {current.message}
                  </Link>
                ) : (
                  current.message
                )}
              </m.p>
            </AnimatePresence>
          )}
          {canRotate && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="ml-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/70 hover:text-white"
              aria-label={paused ? "Resume announcements" : "Pause announcements"}
            >
              {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            </button>
          )}
        </div>

        <p className="hidden shrink-0 items-center gap-2 font-tagline text-[0.95rem] text-gold-light italic xl:flex">
          {siteConfig.shortTagline}
          <Globe aria-hidden className="h-4 w-4" />
        </p>
        <CurrencySwitcher variant="dark" className="hidden lg:inline-flex" />
      </div>
    </div>
  );
}
