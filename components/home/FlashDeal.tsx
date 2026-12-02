import { ArrowRight, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BLUR_DATA_URL } from "@/lib/images";
import type { Banner } from "@/types";
import { Countdown } from "./Countdown";

export function FlashDeal({ banner }: { banner: Banner }) {
  return (
    <section aria-labelledby="flash-title" className="py-12 lg:py-16">
      <Container>
        <Reveal>
          <div className="relative grid overflow-hidden rounded-card bg-green-band shadow-soft-lg md:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr_auto] lg:items-center">
            {banner.image && (
              <div className="relative aspect-[16/9] md:aspect-auto md:h-full">
                <Image
                  src={banner.image.desktop.src}
                  alt={banner.image.desktop.alt}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 768px) 240px, 100vw"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-6 sm:p-8">
              {banner.eyebrow && (
                <p className="inline-flex items-center gap-1.5 rounded-full bg-gold-btn px-3 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  <Zap aria-hidden className="h-3.5 w-3.5 fill-current" /> {banner.eyebrow}
                </p>
              )}
              <h2 id="flash-title" className="mt-3 text-2xl text-white sm:text-3xl">
                {banner.title}
              </h2>
              {banner.subtitle && <p className="mt-2 text-white/85">{banner.subtitle}</p>}
              {banner.code && (
                <p className="mt-3 text-sm text-white/80">
                  Use code{" "}
                  <span className="rounded border border-dashed border-gold-light px-2 py-0.5 font-semibold tracking-wider text-gold-light">
                    {banner.code}
                  </span>{" "}
                  in your quote request.
                </p>
              )}
              {banner.countdown && banner.endsAt && (
                <div className="mt-5 lg:hidden">
                  <Countdown endsAt={banner.endsAt} />
                </div>
              )}
              {banner.primaryCta && (
                <Link href={banner.primaryCta.href} className="btn-gold mt-6 px-6 py-3 lg:hidden">
                  {banner.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="hidden flex-col items-center gap-5 p-8 lg:flex">
              {banner.countdown && banner.endsAt && <Countdown endsAt={banner.endsAt} />}
              {banner.primaryCta && (
                <Link href={banner.primaryCta.href} className="btn-gold px-6 py-3">
                  {banner.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
