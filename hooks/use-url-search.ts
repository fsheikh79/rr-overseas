"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "rr:urlsearch";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

const getSnapshot = () => window.location.search;
// The static HTML is rendered for the default (empty) query; the browser then
// switches to the real query string without discarding server-rendered markup.
const getServerSnapshot = () => "";

/**
 * Reads and replaces the URL query string without `useSearchParams`, which
 * would force a Suspense boundary and re-create the statically rendered list.
 * Next.js keeps its router in sync with native history updates.
 */
export function useUrlSearch() {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const replace = useCallback((qs: string) => {
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    window.history.replaceState(window.history.state, "", url);
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [search, replace] as const;
}
