import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Cta } from "@/types";
import { SectionTitle } from "./SectionTitle";

interface SectionHeaderProps {
  id?: string;
  title: string;
  subtitle?: string;
  cta?: Cta;
  /** Extra controls (e.g. carousel arrows) shown under the title. */
  children?: ReactNode;
}

/** Centered gold-divider title with optional CTA link and controls. */
export function SectionHeader({ id, title, subtitle, cta, children }: SectionHeaderProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <SectionTitle id={id} title={title} tagline={subtitle} />
      {(cta || children) && (
        <div className="flex items-center gap-4">
          {cta && (
            <Link
              href={cta.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest underline-offset-4 hover:text-gold-ink hover:underline"
            >
              {cta.label} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
