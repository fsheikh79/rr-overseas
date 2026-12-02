import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumb trail starting at Home; the last crumb is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const trail = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: crumb.label,
            ...(crumb.href && { item: new URL(crumb.href, siteConfig.url).toString() }),
          })),
        }}
      />
      <ol className={cn("flex flex-wrap items-center gap-1 text-xs text-muted sm:text-sm")}>
        {trail.map((crumb, i, all) => (
          <li key={crumb.label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight aria-hidden className="h-3.5 w-3.5 text-gold-ink" />}
            {crumb.href && i < all.length - 1 ? (
              <Link href={crumb.href} className="hover:text-forest hover:underline">
                {crumb.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="max-w-[14rem] truncate font-medium text-forest sm:max-w-md"
              >
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
