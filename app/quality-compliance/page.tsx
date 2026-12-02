import { BadgeCheck, Download, FileText } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/content/CtaBand";
import { FeatureGrid } from "@/components/content/FeatureGrid";
import { Section } from "@/components/content/Section";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { getCertifications, getQualityContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { ScrollRegion } from "@/components/ui/ScrollRegion";

export const metadata: Metadata = pageMetadata({
  title: "Quality & Compliance",
  description: `GMP manufacturing, ISO 9001, batch lab testing and export compliance for ${siteConfig.brand} products by ${siteConfig.name}.`,
  path: "/quality-compliance",
});

export default function QualityCompliancePage() {
  const quality = getQualityContent();
  const certifications = getCertifications();

  return (
    <>
      <PageHeader
        title="Quality & Compliance"
        tagline="Tested, certified and traceable"
        breadcrumbs={[{ label: "Quality & Compliance" }]}
      />

      <section aria-labelledby="promise-title" className="py-14 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 id="promise-title" className="sr-only">
              Our quality promise
            </h2>
            {quality.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg text-ink/90">
                {p}
              </p>
            ))}
            <FeatureGrid items={quality.pillars} columns={2} className="mt-8" />
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft">
              <Image
                src={quality.image.src}
                alt={quality.image.alt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <Section
        id="certifications"
        title="Certifications"
        tagline="Licences and standards we hold"
        className="bg-pale/60"
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <li key={c.id}>
              <Reveal delay={i * 0.05} className="h-full">
                <div className="flex h-full gap-4 rounded-card bg-white p-5 shadow-soft">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-btn text-white">
                    <BadgeCheck aria-hidden className="h-7 w-7" />
                  </span>
                  <span>
                    <h3 className="text-lg">{c.name}</h3>
                    <p className="mt-1 text-sm text-ink/90">{c.description}</p>
                    <p className="mt-1 text-xs text-muted">Issued by {c.issuer}</p>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab-testing" title="Lab Testing" tagline="What we check in every batch">
        <ScrollRegion label="Lab testing table" className="rounded-card bg-white shadow-soft">
          <table className="w-full min-w-[36rem] text-sm">
            <caption className="sr-only">Batch release tests, methods and limits</caption>
            <thead>
              <tr className="bg-green-band text-left text-white">
                <th scope="col" className="p-4 font-semibold">
                  Parameter
                </th>
                <th scope="col" className="p-4 font-semibold">
                  Method
                </th>
                <th scope="col" className="p-4 font-semibold">
                  Limit
                </th>
              </tr>
            </thead>
            <tbody>
              {quality.labTests.map((t) => (
                <tr key={t.parameter} className="border-t border-gold/20 even:bg-pale/50">
                  <th scope="row" className="p-4 text-left font-semibold text-forest">
                    {t.parameter}
                  </th>
                  <td className="p-4">{t.method}</td>
                  <td className="p-4">{t.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollRegion>
      </Section>

      <Section
        id="regulatory"
        title="Market Compliance"
        tagline="GMP, ISO, FDA and EU support"
        className="bg-trust"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {quality.regulatory.map((r) => (
            <article key={r.id} className="rounded-card bg-white p-6 shadow-soft">
              <h3 className="text-lg">{r.title}</h3>
              {r.body.map((p) => (
                <p key={p.slice(0, 24)} className="mt-2 text-sm text-ink/90">
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="documents"
        title="Download Sample Documents"
        tagline="See what ships with your order"
      >
        <ul className="grid gap-5 md:grid-cols-3">
          {quality.documents.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                download
                className="group flex h-full items-start gap-4 rounded-card border border-gold/30 bg-white p-5 shadow-soft transition-transform hover:-translate-y-0.5"
              >
                <FileText aria-hidden className="h-10 w-10 shrink-0 text-gold-ink" />
                <span className="flex-1">
                  <span className="block font-heading font-semibold text-forest group-hover:underline">
                    {d.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">{d.description}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
                    <Download aria-hidden className="h-4 w-4" /> Download {d.sizeLabel}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-muted">
          Sample documents for illustration. Batch-specific certificates are supplied with every
          order.
        </p>
      </Section>

      <CtaBand
        title="Need specific documents for your market?"
        body="Ask our compliance team for COAs, MSDS sheets, Halal or Free Sale certificates."
      />
    </>
  );
}
