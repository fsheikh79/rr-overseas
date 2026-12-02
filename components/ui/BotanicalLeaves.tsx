"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface BotanicalLeavesProps {
  className?: string;
  /** "light" for pale backgrounds, "dark" for the green band. */
  tone?: "light" | "dark";
  /** Mirror horizontally (for right-side placement). */
  flip?: boolean;
  /** Parallax strength in px over the element's scroll range. */
  parallax?: number;
}

const LEAF = "M0 0 C 70 -46, 230 -52, 320 0 C 230 52, 70 46, 0 0 Z";

/** Large decorative leaves with optional scroll parallax (transform only). */
export function BotanicalLeaves({
  className,
  tone = "light",
  flip = false,
  parallax = 40,
}: BotanicalLeavesProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [parallax, -parallax]);

  const fills =
    tone === "light"
      ? ["#0B4A26", "#0F5B31", "#3FA535", "#1C7A43"]
      : ["#3FA535", "#CDE6A5", "#1C7A43", "#3FA535"];
  const leaves = [
    { r: -55, x: 0, y: 340, s: 1.15, o: 0.95 },
    { r: -25, x: -10, y: 250, s: 1, o: 0.9 },
    { r: -80, x: 40, y: 420, s: 0.9, o: 0.85 },
    { r: 5, x: -30, y: 150, s: 0.8, o: 0.75 },
  ];

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none", flip && "-scale-x-100", className)}
    >
      <m.svg
        viewBox="0 0 360 480"
        className="h-full w-full"
        style={reduceMotion ? undefined : { y }}
      >
        {leaves.map((l, i) => (
          <g
            key={i}
            transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}
            opacity={tone === "dark" ? l.o * 0.18 : l.o}
          >
            <path d={LEAF} fill={fills[i]} />
            <path
              d="M6 0 H 300"
              stroke={tone === "light" ? "#CDE6A5" : "#F3F8E2"}
              strokeOpacity="0.5"
              strokeWidth="2"
            />
            {[50, 100, 150, 200, 250].map((x) => (
              <path
                key={x}
                d={`M${x} 0 q 18 -14 40 -${24 - Math.abs(150 - x) / 12} M${x} 0 q 18 14 40 ${24 - Math.abs(150 - x) / 12}`}
                stroke={tone === "light" ? "#CDE6A5" : "#F3F8E2"}
                strokeOpacity="0.35"
                strokeWidth="1.2"
                fill="none"
              />
            ))}
          </g>
        ))}
      </m.svg>
    </div>
  );
}
