import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/content/CtaBand";
import { FeatureGrid } from "@/components/content/FeatureGrid";
import { ProcessTimeline } from "@/components/content/ProcessTimeline";
import { Section } from "@/components/content/Section";
import { StatsCounters } from "@/components/home/StatsCounters";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";
import { getAboutContent, getHomepageContent } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: `The story, mission and team behind ${siteConfig.name} and the ${siteConfig.brand} range, made in Bhavnagar, Gujarat since ${siteConfig.foundedYear}.`,
  path: "/about",
});

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

export default function AboutPage() {
  const { intro, mission, milestones, team, manufacturing } = getAboutContent();
  return (
    <>
      <PageHeader
        title="About Us"
        tagline={siteConfig.tagline}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section aria-labelledby="story-title" className="py-14 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft">
              <Image
                src={intro.image.src}
                alt={intro.image.alt}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <p className="font-tagline text-xl text-gold-ink italic">{intro.eyebrow}</p>
            <h2 id="story-title" className="mt-1 text-3xl sm:text-4xl">
              {intro.title}
            </h2>
            <span aria-hidden className="mt-5 block h-px w-24 bg-gold" />
            {intro.body.map((p) => (
              <p key={p.slice(0, 24)} className="mt-4 text-ink/90">
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <Section
        id="mission"
        title="What Drives Us"
        tagline="Purpose, ambition and principles"
        className="bg-pale/60"
      >
        <FeatureGrid items={mission} columns={3} />
      </Section>

      <StatsCounters
        title="RR Overseas in Numbers"
        subtitle="A decade of growth, one partner at a time"
        stats={getHomepageContent().stats}
      />

      <Section id="journey" title="Our Journey" tagline="Milestones since 2016">
        <ol className="relative mx-auto max-w-3xl border-l border-gold/50 pl-8">
          {milestones.map((m, i) => (
            <li key={m.year} className="relative pb-8 last:pb-0">
              <span
                aria-hidden
                className="absolute top-1 -left-[2.4rem] h-4 w-4 rounded-full border-2 border-white bg-gold shadow-soft"
              />
              <Reveal delay={i * 0.05}>
                <p className="font-heading text-xl font-semibold text-gold-ink">{m.year}</p>
                <h3 className="text-lg">{m.title}</h3>
                <p className="text-sm text-muted">{m.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="process"
        title={manufacturing.title}
        tagline="Farm to finished pack"
        className="bg-trust"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            {manufacturing.body.map((p) => (
              <p key={p.slice(0, 24)} className="mb-4 text-ink/90">
                {p}
              </p>
            ))}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-soft">
            <Image
              src={manufacturing.image.src}
              alt={manufacturing.image.alt}
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="mt-12">
          <ProcessTimeline steps={manufacturing.steps} />
        </div>
      </Section>

      <Section id="team" title="Meet the Team" tagline="The people behind every shipment">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <li key={member.name}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="h-full rounded-card bg-white p-6 text-center shadow-soft">
                  <span
                    aria-hidden
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-band font-heading text-2xl font-semibold text-gold-light ring-4 ring-gold/30"
                  >
                    {initials(member.name)}
                  </span>
                  <h3 className="mt-4 text-lg">{member.name}</h3>
                  <p className="font-tagline text-base text-gold-ink italic">{member.role}</p>
                  <p className="mt-2 text-sm text-muted">{member.bio}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand
        title="Let's grow together"
        body="Tell us about your market and we'll put together the right range, pricing and paperwork."
      />
    </>
  );
}
