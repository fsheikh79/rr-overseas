"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import type { Cta, Product } from "@/types";

interface ProductCarouselProps {
  id: string;
  title: string;
  subtitle?: string;
  cta?: Cta;
  products: Product[];
  className?: string;
}

export function ProductCarousel({
  id,
  title,
  subtitle,
  cta,
  products,
  className,
}: ProductCarouselProps) {
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: "auto",
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    if (!embla) return;
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    update();
    embla.on("select", update).on("reInit", update);
    return () => {
      embla.off("select", update).off("reInit", update);
    };
  }, [embla, update]);

  const headingId = `${id}-title`;
  const arrowClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white text-forest shadow-soft transition disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-forest enabled:hover:text-white";

  return (
    <section aria-labelledby={headingId} className={cn("py-16 lg:py-20", className)}>
      <Container>
        <SectionHeader id={headingId} title={title} subtitle={subtitle} cta={cta}>
          <div className="flex gap-2">
            <button
              type="button"
              className={arrowClass}
              onClick={() => embla?.scrollPrev()}
              disabled={!canPrev}
              aria-label={`Previous ${title}`}
              aria-controls={`${id}-track`}
            >
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button
              type="button"
              className={arrowClass}
              onClick={() => embla?.scrollNext()}
              disabled={!canNext}
              aria-label={`Next ${title}`}
              aria-controls={`${id}-track`}
            >
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </SectionHeader>

        <div ref={viewportRef} className="-mx-4 mt-10 overflow-hidden px-4 py-2 sm:mx-0 sm:px-0">
          <ul id={`${id}-track`} className="-ml-5 flex touch-pan-y" aria-label={title}>
            {products.map((product) => (
              <li
                key={product.id}
                className="min-w-0 flex-[0_0_78%] pl-5 min-[480px]:flex-[0_0_55%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%]"
              >
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
