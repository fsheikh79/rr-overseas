"use client";

import { Expand, Play } from "lucide-react";
import Image from "next/image";
import { useState, type MouseEvent } from "react";
import { getProductMedia } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";
import { Lightbox } from "./Lightbox";

interface ProductGalleryProps {
  product: Product;
  index: number;
  onIndexChange: (index: number) => void;
  /** Load the first image eagerly (main product page). */
  priority?: boolean;
  sizes?: string;
}

/**
 * Main image with hover zoom (fine pointers), thumbnails, video and a
 * fullscreen lightbox. `index` is controlled so variants can switch the image.
 */
export function ProductGallery({
  product,
  index,
  onIndexChange,
  priority,
  sizes = "(min-width: 1024px) 45vw, 100vw",
}: ProductGalleryProps) {
  const media = getProductMedia(product);
  const [lightbox, setLightbox] = useState(false);
  const [origin, setOrigin] = useState<string | null>(null);
  const current = media[index] ?? media[0];

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-card bg-pale shadow-soft">
        {current.type === "image" ? (
          <div
            className="group absolute inset-0 cursor-zoom-in"
            onMouseMove={onMove}
            onMouseLeave={() => setOrigin(null)}
          >
            {media.map(
              (item, i) =>
                item.type === "image" && (
                  <Image
                    key={item.src}
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={sizes}
                    priority={priority && i === 0}
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    aria-hidden={i !== index}
                    className={cn(
                      "object-cover transition-[opacity,transform] duration-300",
                      i === index ? "opacity-100" : "opacity-0",
                      origin && i === index && "pointer-fine:scale-[2]",
                    )}
                    style={origin ? { transformOrigin: origin } : undefined}
                  />
                ),
            )}
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="absolute inset-0"
              aria-label={`Open ${current.alt} fullscreen`}
            />
          </div>
        ) : (
          <video
            key={current.src}
            src={current.src}
            poster={current.poster}
            controls
            playsInline
            preload="none"
            className="absolute inset-0 h-full w-full object-cover"
            aria-label={current.title}
          >
            <track kind="captions" />
          </video>
        )}
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-forest shadow-soft hover:scale-105"
          aria-label="View fullscreen"
        >
          <Expand aria-hidden className="h-4 w-4" />
        </button>
      </div>

      {media.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2" aria-label="Product images">
          {media.map((item, i) => (
            <li key={item.src}>
              <button
                type="button"
                onClick={() => onIndexChange(i)}
                aria-label={`Show ${item.type === "video" ? "video" : item.alt}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-square w-full overflow-hidden rounded-lg border-2 bg-pale",
                  i === index ? "border-gold" : "border-transparent hover:border-gold/40",
                )}
              >
                <Image
                  src={item.type === "image" ? item.src : item.poster}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
                {item.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-forest/40 text-white">
                    <Play aria-hidden className="h-6 w-6 fill-current" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {lightbox && (
        <Lightbox
          media={media}
          index={index}
          onIndexChange={onIndexChange}
          onClose={() => setLightbox(false)}
          title={product.name}
        />
      )}
    </div>
  );
}
