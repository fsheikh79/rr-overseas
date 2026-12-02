import { ArrowRight, Megaphone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import type { Banner } from "@/types";

export function CategoryStrip({ banner }: { banner: Banner }) {
  return (
    <aside aria-label="Promotion" className="py-6">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 rounded-card border border-gold/50 bg-trust px-6 py-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-4">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-btn text-white sm:flex">
              <Megaphone aria-hidden className="h-5 w-5" />
            </span>
            <div>
              <p className="font-heading text-lg font-semibold text-forest">{banner.title}</p>
              {banner.subtitle && <p className="text-sm text-muted">{banner.subtitle}</p>}
            </div>
          </div>
          {banner.primaryCta && (
            <Link href={banner.primaryCta.href} className="btn-green shrink-0">
              {banner.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          )}
        </div>
      </Container>
    </aside>
  );
}
