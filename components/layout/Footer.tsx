import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { getCategories, getCertifications, getFooterQuickLinks, getLegalLinks } from "@/lib/data";
import { LazyNewsletterForm } from "./LazyNewsletterForm";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 font-heading text-lg font-semibold text-gold-light">
      {children}
      <span aria-hidden className="h-px w-8 bg-gold" />
    </h2>
  );
}

const linkClass = "text-sm text-white/80 transition-colors hover:text-gold-light";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-green-band text-white">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Logo variant="light" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
            {siteConfig.description}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" />
              <span className="text-white/80">
                {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
                {siteConfig.address.postalCode}, {siteConfig.address.country}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail aria-hidden className="h-4 w-4 shrink-0 text-gold-light" />
              <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                {siteConfig.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone aria-hidden className="h-4 w-4 shrink-0 text-gold-light" />
              <a href={siteConfig.phoneHref} className={linkClass}>
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <FooterHeading>Quick Links</FooterHeading>
          <ul className="space-y-2.5">
            {getFooterQuickLinks().map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Product categories" className="lg:col-span-3">
          <FooterHeading>Our Products</FooterHeading>
          <ul className="space-y-2.5">
            {getCategories().map((c) => (
              <li key={c.slug}>
                <Link href={`/products/category/${c.slug}`} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <FooterHeading>Newsletter</FooterHeading>
          <p className="mb-4 text-sm text-white/80">
            New launches, export updates and beauty insights. No spam, ever.
          </p>
          <LazyNewsletterForm />
          <ul aria-label="Social media" className="mt-6 flex gap-2.5">
            {siteConfig.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${siteConfig.name} on ${s.label}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-gold-light transition-colors hover:bg-gold hover:text-white"
                >
                  <BrandIcon name={s.label} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-site px-4 py-6 sm:px-6 lg:px-8">
          <h2 className="sr-only">Certifications</h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {getCertifications().map((c) => (
              <li
                key={c.id}
                title={c.name}
                className="flex items-center gap-1.5 rounded-full border border-gold/40 px-3 py-1 text-xs font-semibold tracking-wide text-gold-light"
              >
                <ShieldCheck aria-hidden className="h-3.5 w-3.5" />
                {c.shortName}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-forest">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-white/70 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year} {siteConfig.name}. All rights reserved. {siteConfig.brand}™ is a brand of{" "}
            {siteConfig.name}.
          </p>
          <ul className="flex gap-4">
            {getLegalLinks().map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
