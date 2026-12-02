import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Circular gold "RR" monogram. Replace with /public/images/logo.png when supplied. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden
      className={cn("h-10 w-10 shrink-0 sm:h-12 sm:w-12", className)}
    >
      <defs>
        <linearGradient id="rr-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E2C35A" />
          <stop offset="100%" stopColor="#A8841A" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#0B4A26" stroke="url(#rr-gold)" strokeWidth="3" />
      <circle cx="32" cy="32" r="25" fill="none" stroke="url(#rr-gold)" strokeWidth="0.75" />
      <path d="M32 9c4 3 5 7 3 10-2-2-5-3-6-6 0-2 1-3 3-4Z" fill="#3FA535" />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontSize="22"
        fontWeight="700"
        fill="url(#rr-gold)"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        RR
      </text>
    </svg>
  );
}

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/** Monogram + "RR OVERSEAS" wordmark + tagline, linking home. */
export function Logo({ variant = "dark", className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} home`}
      className={cn("flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-2.5", className)}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-heading text-base font-bold tracking-wide min-[400px]:text-lg sm:text-xl",
            variant === "dark" ? "text-forest" : "text-white",
          )}
        >
          RR OVERSEAS
        </span>
        <span
          className={cn(
            "mt-1 text-[0.5rem] font-semibold tracking-[0.1em] max-[359px]:hidden min-[400px]:text-[0.55rem] sm:text-[0.6rem] sm:tracking-[0.12em] xl:tracking-[0.1em]",
            variant === "dark" ? "text-gold-dark" : "text-gold-light",
          )}
        >
          {siteConfig.tagline.toUpperCase()}
        </span>
      </span>
    </Link>
  );
}
