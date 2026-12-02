"use client";

import { useSyncExternalStore } from "react";

/**
 * True once the visitor has interacted with the page (tap, key, wheel, or real
 * mouse movement). Used to delay autoplaying content until after first paint so
 * it never affects Largest Contentful Paint.
 *
 * "scroll" is deliberately not used: it also fires for programmatic scrolls.
 * Mouse movement counts only after real travel: emulators and some browsers
 * fire a synthetic pointermove on load.
 */
let engaged = false;
const listeners = new Set<() => void>();
let attached = false;

function engage() {
  if (engaged) return;
  engaged = true;
  detach();
  listeners.forEach((l) => l());
}

const EVENTS = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
let travelled = 0;
function onMove(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  travelled += Math.abs(e.movementX) + Math.abs(e.movementY);
  if (travelled > 24) engage();
}

function attach() {
  if (attached || engaged) return;
  attached = true;
  EVENTS.forEach((e) => window.addEventListener(e, engage, { passive: true }));
  window.addEventListener("pointermove", onMove, { passive: true });
}

function detach() {
  EVENTS.forEach((e) => window.removeEventListener(e, engage));
  window.removeEventListener("pointermove", onMove);
  attached = false;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  attach();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) detach();
  };
}

export function useUserEngaged() {
  return useSyncExternalStore(
    subscribe,
    () => engaged,
    () => false,
  );
}
