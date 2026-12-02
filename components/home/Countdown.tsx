"use client";

import { useEffect, useState } from "react";
import { useHydrated } from "@/hooks/use-hydrated";

function remaining(endsAt: number, now: number) {
  const ms = Math.max(0, endsAt - now);
  return {
    done: ms === 0,
    parts: [
      { label: "Days", value: Math.floor(ms / 86_400_000) },
      { label: "Hours", value: Math.floor(ms / 3_600_000) % 24 },
      { label: "Mins", value: Math.floor(ms / 60_000) % 60 },
      { label: "Secs", value: Math.floor(ms / 1000) % 60 },
    ],
  };
}

/** Live countdown. Renders "--" on the server to avoid hydration mismatch. */
export function Countdown({ endsAt }: { endsAt: string }) {
  const hydrated = useHydrated();
  const end = new Date(endsAt).getTime();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const { done, parts } = remaining(end, now);
  if (hydrated && done) {
    return <p className="font-semibold text-gold-light">This offer has ended.</p>;
  }

  return (
    <div role="timer" aria-label="Time left on this offer">
      <ol className="flex gap-2 sm:gap-3">
        {parts.map((p) => (
          <li
            key={p.label}
            className="flex w-16 flex-col items-center rounded-card border border-gold/50 bg-white/10 py-2 sm:w-[4.5rem]"
          >
            <span
              className="font-heading text-2xl font-bold text-white tabular-nums sm:text-3xl"
              aria-hidden={!hydrated}
            >
              {hydrated ? String(p.value).padStart(2, "0") : "--"}
            </span>
            <span className="text-[0.65rem] tracking-wider text-gold-light uppercase">
              {p.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
