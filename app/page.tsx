import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { CountryMarquee } from "@/components/home/CountryMarquee";
import { FlashDeal } from "@/components/home/FlashDeal";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { PromoPopup } from "@/components/home/PromoPopup";
import { RecentlyViewed } from "@/components/home/RecentlyViewed";
import { StatsCounters } from "@/components/home/StatsCounters";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { WorldMap } from "@/components/home/WorldMap";
import {
  getActiveBanner,
  getActiveBanners,
  getBestSellers,
  getCountries,
  getHomepageContent,
  getNewArrivals,
  getTestimonials,
  getWorldMap,
} from "@/lib/data";
import type { HomeSection } from "@/types";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Re-check banner schedules (startsAt/endsAt) hourly; the page stays static. */
export const revalidate = 3600;

function renderSection(section: HomeSection, key: number) {
  const content = getHomepageContent();
  switch (section.type) {
    case "hero": {
      const slides = getActiveBanners("hero");
      return slides.length ? (
        <HeroSlider key={key} slides={slides} settings={content.hero} />
      ) : null;
    }
    case "trust-strip":
      return <TrustStrip key={key} />;
    case "categories":
      return <CategoryShowcase key={key} title={section.title} subtitle={section.subtitle} />;
    case "category-strip": {
      const banner = getActiveBanner("category-strip");
      return banner ? <CategoryStrip key={key} banner={banner} /> : null;
    }
    case "product-carousel":
      return (
        <ProductCarousel
          key={key}
          id={section.id}
          title={section.title}
          subtitle={section.subtitle}
          cta={section.cta}
          products={section.source === "best-sellers" ? getBestSellers() : getNewArrivals()}
          className={section.source === "new-arrivals" ? "bg-pale/60" : undefined}
        />
      );
    case "why-choose-us":
      return <WhyChooseUs key={key} />;
    case "mid-promo": {
      const banner = getActiveBanner("mid-promo");
      return banner ? <FlashDeal key={key} banner={banner} /> : null;
    }
    case "stats":
      return (
        <StatsCounters
          key={key}
          title={section.title}
          subtitle={section.subtitle}
          stats={content.stats}
        />
      );
    case "world-map":
      return (
        <WorldMap
          key={key}
          title={section.title}
          subtitle={section.subtitle}
          map={getWorldMap()}
          countries={getCountries()}
        />
      );
    case "testimonials":
      return (
        <Testimonials
          key={key}
          title={section.title}
          subtitle={section.subtitle}
          testimonials={getTestimonials()}
        />
      );
    case "country-marquee":
      return <CountryMarquee key={key} title={section.title} countries={getCountries()} />;
    case "recently-viewed":
      return <RecentlyViewed key={key} title={section.title} />;
  }
}

export default function HomePage() {
  const popup = getActiveBanner("popup");
  return (
    <>
      {/* One Suspense boundary per section lets React hydrate them in separate,
          interruptible chunks instead of one long main-thread task. */}
      {getHomepageContent().sections.map((section, i) => (
        <Suspense key={i}>{renderSection(section, i)}</Suspense>
      ))}
      {popup && <PromoPopup banner={popup} />}
    </>
  );
}
