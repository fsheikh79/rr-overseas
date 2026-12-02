import type { ReactNode } from "react";
import { BotanicalLeaves } from "./BotanicalLeaves";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";

interface PageHeaderProps {
  title: string;
  tagline?: string;
  breadcrumbs: Crumb[];
  children?: ReactNode;
}

/** Inner-page hero: botanical gradient band, breadcrumbs and gold-divider title. */
export function PageHeader({ title, tagline, breadcrumbs, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-hero py-10 sm:py-14">
      <BotanicalLeaves className="absolute -top-10 -left-20 h-[220px] w-[170px] opacity-30 sm:opacity-50" />
      <Container className="relative">
        <Breadcrumbs items={breadcrumbs} className="[&>ol]:justify-center" />
        <SectionTitle as="h1" title={title} tagline={tagline} className="mt-4" />
        {children}
      </Container>
    </section>
  );
}
