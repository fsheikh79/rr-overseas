"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Stat } from "@/types";

function Counter({ value, suffix }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {/* Screen readers get the final value immediately. */}
      <span aria-hidden>
        {display}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}

export function StatsCounters({
  title,
  subtitle,
  stats,
}: {
  title: string;
  subtitle: string;
  stats: Stat[];
}) {
  return (
    <section aria-labelledby="stats-title" className="bg-trust py-16 lg:py-20">
      <Container>
        <SectionHeader id="stats-title" title={title} subtitle={subtitle} />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <li
              key={s.label}
              className="flex flex-col items-center rounded-card border border-gold/30 bg-white px-4 py-7 text-center shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-pale text-forest">
                <DynamicIcon name={s.icon} className="h-6 w-6 stroke-[1.5]" />
              </span>
              <span className="mt-3 font-heading text-4xl font-bold text-forest sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="mt-1 text-sm text-muted">{s.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
