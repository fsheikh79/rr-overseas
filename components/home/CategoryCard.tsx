"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useUserEngaged } from "@/hooks/use-user-engaged";
import { BLUR_DATA_URL } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

interface CategoryCardProps {
  href: string;
  name: string;
  description: string;
  /** First image is the category image; the rest are top products. */
  images: ImageAsset[];
  /** Stagger offset so cards don't change in sync. */
  offsetMs?: number;
}

const ROTATE_MS = 3500;

export function CategoryCard({ href, name, description, images, offsetMs = 0 }: CategoryCardProps) {
  const reduceMotion = useReducedMotion();
  // Rotate only after the visitor interacts, so the page settles quickly on load.
  const engaged = useUserEngaged();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  // Mount the current image and the next one so cross-fades never show a gap.
  const [mounted, setMounted] = useState<number[]>([0, 1]);

  useEffect(() => {
    if (!engaged || reduceMotion || hovered || images.length < 2) return;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      const tick = () =>
        setIndex((i) => {
          const next = (i + 1) % images.length;
          const after = (next + 1) % images.length;
          setMounted((m) => (m.includes(after) ? m : [...m, after]));
          return next;
        });
      tick();
      interval = window.setInterval(tick, ROTATE_MS);
    }, ROTATE_MS + offsetMs);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [engaged, reduceMotion, hovered, images.length, offsetMs]);

  return (
    <Link
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group block overflow-hidden rounded-card bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1 hover:shadow-soft-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-pale">
        {images.map((img, i) =>
          mounted.includes(i) ? (
            <Image
              key={img.src}
              src={img.src}
              alt={i === 0 ? img.alt : ""}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              className={cn(
                "object-cover transition-[opacity,transform] duration-700 group-hover:scale-105",
                i === index ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
      </div>
      <div className="flex items-center justify-between gap-3 bg-green-band px-4 py-3.5">
        <span className="min-w-0">
          <span className="block font-heading text-[0.95rem] leading-tight font-semibold text-white">
            {name}
          </span>
          <span className="sr-only">: {description}</span>
        </span>
        <span
          aria-hidden
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-btn text-white transition-transform group-hover:translate-x-1"
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
