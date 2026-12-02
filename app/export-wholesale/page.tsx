import { Check, Minus } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/content/CtaBand";
import { FeatureGrid } from "@/components/content/FeatureGrid";
import { ProcessTimeline } from "@/components/content/ProcessTimeline";
import { Section } from "@/components/content/Section";
import { WorldMap } from "@/components/home/WorldMap";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import {
  getCountries,
  getCountriesByRegion,
  getExportContent,
  getIncoterms,
  getWorldMap,
} from "@/lib/data";
import type { Incoterm } from "@/types";
import { pageMetadata } from "@/lib/seo";
import { ScrollRegion } from "@/components/ui/ScrollRegion";

export const metadata: Metadata = pageMetadata({
  title: "Export & Wholesale",
  description: `Bulk orders, MOQs, Incoterms, private label and worldwide shipping from ${siteConfig.name}, ${siteConfig.location}.`,
  path: "/export-wholesale",
});

const RESPONSIBILITIES: { key: keyof Incoterm["includes"] | "export"; label: string }[] = [
  { key: "export", label: "Export packing & customs clearance" },
  { key: "inland", label: "Transport to Indian port" },
  { key: "freight", label: "Sea / air freight to your port" },
  { key: "insurance", label: "Marine insurance" },
];

export default function ExportWholesalePage() {
  const content = getExportContent();
  const incoterms = getIncoterms();
  const countries = getCountries();
  const regions = Object.entries(getCountriesByRegion()).filter(([, list]) => list.length);

  return (
    <>
      <PageHeader
        title="Export & Wholesale"
        tagline="Bulk supply and private label, shipped worldwide"
        breadcrumbs={[{ label: "Export & Wholesale" }]}
      >
        <div className="mx-auto mt-6 max-w-2xl space-y-3 text-center text-ink/90">
          {content.intro.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </PageHeader>

      <Section id="bulk" title={content.bulk.title} tagline="MOQs and tiered pricing">
        <div className="mx-auto mb-10 max-w-2xl text-center text-ink/90">
          {content.bulk.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <Link href="/products" className="btn-green mt-6">
            See MOQs on every product
          </Link>
        </div>
        <FeatureGrid items={content.bulk.points} />
      </Section>

      <Section
        id="incoterms"
        title="Incoterms Explained"
        tagline="Who pays for what, at a glance"
        className="bg-pale/60"
      >
        <ScrollRegion label="Incoterms comparison" className="rounded-card bg-white shadow-soft">
          <table className="w-full min-w-[36rem] text-sm">
            <caption className="sr-only">
              Costs and responsibilities RR Overseas covers under each Incoterm
            </caption>
            <thead>
              <tr className="bg-green-band text-white">
                <th scope="col" className="p-4 text-left font-semibold">
                  We take care of…
                </th>
                {incoterms.map((t) => (
                  <th key={t.code} scope="col" className="p-4 text-center font-semibold">
                    <span className="block font-heading text-lg text-gold-light">{t.code}</span>
                    <span className="font-normal text-white/80">{t.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RESPONSIBILITIES.map((r) => (
                <tr key={r.key} className="border-t border-gold/20">
                  <th scope="row" className="p-4 text-left font-semibold text-forest">
                    {r.label}
                  </th>
                  {incoterms.map((t) => {
                    const yes = r.key === "export" ? t.code !== "EXW" : t.includes[r.key];
                    return (
                      <td key={t.code} className="p-4 text-center">
                        {yes ? (
                          <Check aria-label="Included" className="mx-auto h-5 w-5 text-leaf" />
                        ) : (
                          <Minus
                            aria-label="Buyer arranges"
                            className="mx-auto h-5 w-5 text-muted/60"
                          />
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollRegion>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {incoterms.map((t) => (
            <li key={t.code} className="rounded-card border border-gold/30 bg-white p-4 text-sm">
              <strong className="font-heading text-forest">{t.code}:</strong> {t.description}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="private-label"
        title={content.privateLabel.title}
        tagline="Your brand, our expertise"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft">
            <Image
              src={content.privateLabel.image.src}
              alt={content.privateLabel.image.alt}
              fill
              sizes="(min-width: 1024px) 600px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            {content.privateLabel.body.map((p) => (
              <p key={p.slice(0, 24)} className="mb-6 text-ink/90">
                {p}
              </p>
            ))}
            <FeatureGrid items={content.privateLabel.services} columns={2} />
          </div>
        </div>
      </Section>

      <div id="countries" className="scroll-mt-28">
        <WorldMap
          title="Countries We Serve"
          subtitle={`Regular shipments to partners across ${regions.length} regions`}
          map={getWorldMap()}
          countries={countries}
        />
        <Container className="-mt-6 pb-14">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {regions.map(([region, list]) => (
              <li key={region} className="rounded-card bg-white p-5 shadow-soft">
                <h3 className="text-base">{region}</h3>
                <ul className="mt-2 space-y-1 text-sm text-ink/90">
                  {list.map((c) => (
                    <li key={c.code}>
                      <span aria-hidden>{c.flag}</span> {c.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Section
        id="process"
        title="How It Works"
        tagline="From enquiry to delivery"
        className="bg-trust"
      >
        <ProcessTimeline steps={content.process} />
      </Section>

      <Section id="shipping" title="Shipping & Documents" tagline="Sea, air and door delivery">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <FeatureGrid
            items={content.shipping}
            columns={3}
            className="lg:grid-cols-1 xl:grid-cols-3"
          />
          <div className="rounded-card bg-pale p-6">
            <h3 className="text-lg">Export documents we provide</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {content.documents.map((d) => (
                <li key={d} className="flex gap-2">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-leaf" /> {d}
                </li>
              ))}
            </ul>
            <Link
              href="/shipping-policy"
              className="mt-4 inline-block text-sm font-semibold text-forest underline underline-offset-4"
            >
              Read our shipping policy
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Ready to place a bulk order?"
        body="Send us your products, volumes and destination. You'll have a full quotation within 24 hours."
      />
    </>
  );
}
