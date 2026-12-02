import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/config/site";
import { getActiveBanners, getCategories, getHomepageContent } from "@/lib/data";
import { BLUR_DATA_URL } from "@/lib/images";

/** Phase 1 placeholder home page, used to preview the global layout. */
export default function HomePage() {
  const [banner] = getActiveBanners();
  const { trustStrip } = getHomepageContent();
  const categories = getCategories();

  return (
    <>
      <section className="bg-hero" aria-labelledby="hero-title">
        <Container className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20 [&>*]:min-w-0">
          <div>
            <p className="font-tagline text-xl text-gold-dark italic">{banner.eyebrow}</p>
            <h1 id="hero-title" className="mt-2 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {banner.title}
              <br />
              <span className="text-leaf">{banner.highlight}</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted">{banner.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={banner.primaryCta.href} className="btn-gold px-7 py-3 text-base">
                {banner.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              {banner.secondaryCta && (
                <Link href={banner.secondaryCta.href} className="btn-green px-7 py-3 text-base">
                  {banner.secondaryCta.label}
                </Link>
              )}
            </div>
          </div>
          <Image
            src={banner.image.desktop.src}
            alt={banner.image.desktop.alt}
            width={banner.image.desktop.width}
            height={banner.image.desktop.height}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full rounded-card shadow-soft-lg"
          />
        </Container>
      </section>

      <section aria-label="Why buyers trust us" className="border-y border-gold/20 bg-trust">
        <Container as="ul" className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
          {trustStrip.map((f) => (
            <li key={f.title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-white">
                <DynamicIcon name={f.icon} className="h-5 w-5 text-forest" />
              </span>
              <span>
                <span className="block font-heading text-sm font-semibold text-forest">
                  {f.title}
                </span>
                <span className="block text-xs text-muted">{f.description}</span>
              </span>
            </li>
          ))}
        </Container>
      </section>

      <section className="py-16" aria-label="Product categories">
        <Container>
          <SectionTitle title="Our Product Categories" tagline={siteConfig.shortTagline} />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="group block overflow-hidden rounded-card bg-white shadow-soft transition-transform hover:-translate-y-1"
                >
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    width={c.image.width}
                    height={c.image.height}
                    placeholder="blur"
                    blurDataURL={BLUR_DATA_URL}
                    sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <span className="block p-4 text-center font-heading font-semibold text-forest">
                    {c.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
