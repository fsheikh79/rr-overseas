import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getFaqs } from "@/lib/data";
import type { FAQ } from "@/types";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQs",
  description:
    "Answers about MOQs, samples, private label, certifications, shipping and payment terms at RR Overseas.",
  path: "/faq",
});

const CATEGORIES: FAQ["category"][] = ["Orders", "Products", "Export", "Quality", "General"];

export default function FaqPage() {
  const faqs = getFaqs();
  const groups = CATEGORIES.map((category) => ({
    category,
    items: faqs.filter((f) => f.category === category),
  })).filter((g) => g.items.length);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <PageHeader
        title="Frequently Asked Questions"
        tagline="Quick answers for buyers and partners"
        breadcrumbs={[{ label: "FAQs" }]}
      >
        <nav aria-label="FAQ topics" className="mt-6">
          <ul className="flex flex-wrap justify-center gap-2">
            {groups.map((g) => (
              <li key={g.category}>
                <a
                  href={`#${g.category.toLowerCase()}`}
                  className="inline-block rounded-full border border-gold/50 bg-white px-4 py-1.5 text-sm text-forest hover:border-forest"
                >
                  {g.category}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <section className="py-12 sm:py-16">
        <Container className="max-w-3xl space-y-10">
          {groups.map((g, i) => (
            <section
              key={g.category}
              id={g.category.toLowerCase()}
              aria-labelledby={`${g.category}-title`}
              className="scroll-mt-28"
            >
              <h2 id={`${g.category}-title`} className="mb-4 flex items-center gap-3 text-2xl">
                <span aria-hidden className="h-px w-8 bg-gold" />
                {g.category}
              </h2>
              <FaqAccordion items={g.items} defaultOpen={i === 0} />
            </section>
          ))}
          <p className="text-center text-sm text-muted">
            Still have a question?{" "}
            <Link
              href="/contact"
              className="font-semibold text-forest underline underline-offset-4"
            >
              Contact our team
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
