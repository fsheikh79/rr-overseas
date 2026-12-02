import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BotanicalLeaves } from "@/components/ui/BotanicalLeaves";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { getCategories } from "@/lib/data";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

const LINKS = [
  { label: "All Products", href: "/products" },
  { label: "Export & Wholesale", href: "/export-wholesale" },
  { label: "Request a Quote", href: "/quote" },
  { label: "FAQs", href: "/faq" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-hero py-20 sm:py-28">
      <BotanicalLeaves className="absolute -top-10 -left-20 h-[260px] w-[200px] opacity-40" />
      <BotanicalLeaves
        flip
        className="absolute -right-20 -bottom-16 h-[260px] w-[200px] opacity-40"
      />
      <Container className="relative text-center">
        <p aria-hidden className="font-heading text-7xl font-bold text-gold sm:text-8xl">
          404
        </p>
        <SectionTitle
          as="h1"
          title="Page Not Found"
          tagline="The page you're looking for has moved or never existed."
          className="mt-4"
        />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-gold px-7 py-3 text-base">
            Back to Home
          </Link>
          <Link href="/contact" className="btn-green px-7 py-3 text-base">
            Contact Us
          </Link>
        </div>
        <nav aria-label="Popular pages" className="mx-auto mt-12 max-w-2xl">
          <h2 className="text-lg">Popular pages</h2>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {[
              ...LINKS,
              ...getCategories().map((c) => ({
                label: c.name,
                href: `/products/category/${c.slug}`,
              })),
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex items-center justify-between rounded-full bg-white/80 px-4 py-2 text-forest shadow-soft hover:bg-white"
                >
                  {l.label} <ArrowRight aria-hidden className="h-4 w-4 text-gold-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
