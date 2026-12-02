"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Rating } from "@/components/product/Rating";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

interface TestimonialsProps {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

export function Testimonials({ title, subtitle, testimonials }: TestimonialsProps) {
  const [viewportRef, embla] = useEmblaCarousel({ align: "start", loop: true });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelected(embla.selectedScrollSnap());
    setSnaps(embla.scrollSnapList());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  const arrow =
    "flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-white text-forest shadow-soft hover:bg-forest hover:text-white";

  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="bg-pale py-16 lg:py-20"
    >
      <Container>
        <SectionHeader id="testimonials-title" title={title} subtitle={subtitle}>
          <div className="flex gap-2">
            <button
              type="button"
              className={arrow}
              onClick={() => embla?.scrollPrev()}
              aria-label="Previous testimonial"
            >
              <ChevronLeft aria-hidden className="h-5 w-5" />
            </button>
            <button
              type="button"
              className={arrow}
              onClick={() => embla?.scrollNext()}
              aria-label="Next testimonial"
            >
              <ChevronRight aria-hidden className="h-5 w-5" />
            </button>
          </div>
        </SectionHeader>
        <div ref={viewportRef} className="mt-10 overflow-hidden py-2">
          <div className="-ml-6 flex touch-pan-y">
            {testimonials.map((t, i) => (
              <figure
                key={t.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${testimonials.length}`}
                className="min-w-0 flex-[0_0_100%] pl-6 md:flex-[0_0_50%] xl:flex-[0_0_33.333%]"
              >
                <div className="relative flex h-full flex-col rounded-card border border-gold/25 bg-white p-6 shadow-soft">
                  <Quote aria-hidden className="h-8 w-8 fill-gold/20 text-gold" />
                  <Rating value={t.rating} />
                  <blockquote className="mt-3 flex-1 font-tagline text-xl leading-relaxed text-ink italic">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-gold/20 pt-4">
                    <span
                      aria-hidden
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-band font-heading text-sm font-semibold text-gold-light"
                    >
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold text-forest">{t.name}</span>
                      <span className="block text-muted">
                        {t.role}, {t.company} · {t.country}
                      </span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        </div>
        {snaps.length > 1 && (
          <div className="mt-6 flex justify-center gap-1">
            {snaps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => embla?.scrollTo(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                aria-current={i === selected ? "true" : undefined}
                className="group/dot flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-2 rounded-full transition-[width]",
                    i === selected
                      ? "w-8 bg-gold"
                      : "w-2 bg-forest/25 group-hover/dot:bg-forest/50",
                  )}
                />
              </button>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
