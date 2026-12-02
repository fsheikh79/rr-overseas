"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { Portal } from "@/components/ui/Portal";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import type { ProductMedia } from "@/types";

const MAX_SCALE = 4;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

interface LightboxProps {
  media: ProductMedia[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
  title: string;
}

/**
 * Fullscreen media viewer. Images support pinch zoom, drag to pan, double-tap
 * zoom and zoom buttons; at 1x a horizontal swipe changes image.
 */
export function Lightbox({ media, index, onIndexChange, onClose, title }: LightboxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ dist: 0, scale: 1, startX: 0, moved: false });
  useFocusTrap(ref, true, onClose);

  const item = media[index];
  const go = useCallback(
    (delta: number) => {
      setView({ scale: 1, x: 0, y: 0 });
      onIndexChange((index + delta + media.length) % media.length);
    },
    [index, media.length, onIndexChange],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go]);

  const zoomTo = (scale: number) =>
    setView((v) => (scale <= 1 ? { scale: 1, x: 0, y: 0 } : { ...v, scale }));

  const distance = () => {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const onPointerDown = (e: PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      gesture.current = { ...gesture.current, dist: distance(), scale: view.scale, moved: true };
    } else {
      gesture.current = { ...gesture.current, startX: e.clientX, moved: false };
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const scale = clamp(
        (gesture.current.scale * distance()) / gesture.current.dist,
        1,
        MAX_SCALE,
      );
      setView((v) => ({ ...v, scale }));
    } else if (view.scale > 1) {
      gesture.current.moved = true;
      setView((v) => ({ ...v, x: v.x + e.clientX - prev.x, y: v.y + e.clientY - prev.y }));
    }
  };

  const onPointerUp = (e: PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size > 0) return;
    const dx = e.clientX - gesture.current.startX;
    if (view.scale === 1 && !gesture.current.moved && Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    if (view.scale <= 1) setView({ scale: 1, x: 0, y: 0 });
  };

  const control =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20";

  return (
    <Portal>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={`${title}: media viewer`}
        className="fixed inset-0 z-[80] flex flex-col bg-ink/95"
      >
        <div className="flex items-center justify-between gap-2 p-3 text-white">
          <p aria-live="polite" className="px-2 text-sm">
            {index + 1} / {media.length}
          </p>
          <div className="flex gap-2">
            {item.type === "image" && (
              <>
                <button
                  type="button"
                  className={control}
                  onClick={() => zoomTo(view.scale - 1)}
                  disabled={view.scale === 1}
                  aria-label="Zoom out"
                >
                  <ZoomOut aria-hidden className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  className={control}
                  onClick={() => zoomTo(Math.min(MAX_SCALE, view.scale + 1))}
                  disabled={view.scale === MAX_SCALE}
                  aria-label="Zoom in"
                >
                  <ZoomIn aria-hidden className="h-5 w-5" />
                </button>
              </>
            )}
            <button type="button" className={control} onClick={onClose} aria-label="Close viewer">
              <X aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
          {item.type === "image" ? (
            <div
              className="relative h-full w-full touch-none select-none"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onDoubleClick={() => zoomTo(view.scale > 1 ? 1 : 2.5)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="100vw"
                draggable={false}
                className="object-contain transition-transform duration-75"
                style={{
                  transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
                }}
              />
            </div>
          ) : (
            <video
              key={item.src}
              src={item.src}
              poster={item.poster}
              controls
              autoPlay
              playsInline
              className="max-h-full max-w-full"
            >
              <track kind="captions" />
            </video>
          )}

          {media.length > 1 && (
            <>
              <button
                type="button"
                className={`${control} absolute left-3`}
                onClick={() => go(-1)}
                aria-label="Previous"
              >
                <ChevronLeft aria-hidden className="h-6 w-6" />
              </button>
              <button
                type="button"
                className={`${control} absolute right-3`}
                onClick={() => go(1)}
                aria-label="Next"
              >
                <ChevronRight aria-hidden className="h-6 w-6" />
              </button>
            </>
          )}
        </div>
        <p className="p-3 text-center text-xs text-white/70">
          {item.type === "image" ? "Pinch, double-tap or use the buttons to zoom" : item.title}
        </p>
      </div>
    </Portal>
  );
}
