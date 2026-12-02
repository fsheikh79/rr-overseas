import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  tagline?: string;
  className?: string;
  children: ReactNode;
}

/** Page section with a gold-divider title; `id` doubles as the in-page anchor. */
export function Section({ id, title, tagline, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("scroll-mt-28 py-14 lg:py-20", className)}
    >
      <Container>
        <SectionTitle id={`${id}-title`} title={title} tagline={tagline} />
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}
