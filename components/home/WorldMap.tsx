"use client";

import { m, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Country } from "@/types";

interface WorldMapProps {
  title: string;
  subtitle: string;
  map: { width: number; height: number; origin: string; pins: Record<string, [number, number]> };
  countries: Country[];
}

/** Arc from origin to destination, bowed upward in proportion to distance. */
function arc([x1, y1]: [number, number], [x2, y2]: [number, number]) {
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2;
  const cy = Math.min(y1, y2) - dist * 0.35;
  return `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`;
}

export function WorldMap({ title, subtitle, map, countries }: WorldMapProps) {
  const reduceMotion = useReducedMotion();
  // SVG motion runs on the main thread, so only animate while the map is visible.
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const animate = inView && !reduceMotion;
  const origin = map.pins[map.origin];
  // One route per distinct pin position (some countries share a grid point).
  const seen = new Set<string>();
  const routes = countries.filter((c) => {
    const pin = map.pins[c.code];
    if (!pin) return false;
    const key = pin.join(",");
    if (seen.has(key) || key === origin.join(",")) return false;
    seen.add(key);
    return true;
  });

  return (
    <section
      aria-labelledby="map-title"
      className="relative overflow-hidden bg-cream py-16 lg:py-20"
    >
      <Container>
        <SectionHeader id="map-title" title={title} subtitle={subtitle} />
        <figure className="mt-10">
          <div ref={ref} className="relative mx-auto max-w-5xl">
            <svg
              viewBox={`0 0 ${map.width} ${map.height}`}
              className="h-auto w-full"
              role="img"
              aria-label={`Map of export routes from India to ${countries.length} countries`}
            >
              <image
                href="/images/world-map.svg"
                width={map.width}
                height={map.height}
                opacity="0.35"
              />
              {routes.map((c, i) => {
                const d = arc(origin, map.pins[c.code]);
                return (
                  <g key={c.code}>
                    <m.path
                      d={d}
                      fill="none"
                      stroke="#C9A227"
                      strokeWidth="0.3"
                      strokeDasharray="0.6 0.6"
                      strokeLinecap="round"
                      initial={reduceMotion ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                    />
                    {animate && (
                      <circle r="0.55" fill="#0B4A26">
                        <animateMotion
                          dur={`${3.2 + (i % 4) * 0.5}s`}
                          begin={`${i * 0.35}s`}
                          repeatCount="indefinite"
                          path={d}
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
              {routes.map((c) => {
                const [x, y] = map.pins[c.code];
                return (
                  <g key={`pin-${c.code}`} transform={`translate(${x} ${y})`}>
                    {animate && (
                      <circle
                        r="0.9"
                        fill="#3FA535"
                        style={{
                          transformBox: "fill-box",
                          transformOrigin: "center",
                          animation: "pulse-ring 2.4s ease-out infinite",
                        }}
                      />
                    )}
                    <circle r="0.75" fill="#3FA535" stroke="#fff" strokeWidth="0.25" />
                  </g>
                );
              })}
              <g transform={`translate(${origin[0]} ${origin[1]})`}>
                <circle r="1.6" fill="#C9A227" opacity="0.3" />
                <circle r="1.05" fill="#C9A227" stroke="#fff" strokeWidth="0.3" />
              </g>
            </svg>
          </div>
          <figcaption className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-3 w-3 rounded-full bg-gold" /> Bhavnagar, India
              (origin)
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden className="h-3 w-3 rounded-full bg-leaf" /> Export destinations
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
