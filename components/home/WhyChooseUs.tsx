import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { BotanicalLeaves } from "@/components/ui/BotanicalLeaves";
import { Reveal } from "@/components/ui/Reveal";
import { getHomepageContent } from "@/lib/data";

export function WhyChooseUs() {
  const { title, subtitle, points, cta } = getHomepageContent().whyChooseUs;
  return (
    <section
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-green-band py-16 text-white lg:py-20"
    >
      <BotanicalLeaves
        tone="dark"
        flip
        className="absolute -top-10 -right-16 h-[120%] w-[420px] opacity-100"
      />
      <BotanicalLeaves
        tone="dark"
        parallax={25}
        className="absolute -bottom-32 -left-28 h-[360px] w-[280px]"
      />
      <div className="relative mx-auto grid max-w-site gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-8">
        <Reveal>
          <p className="font-tagline text-xl text-gold-light italic">Your trusted export partner</p>
          <h2 id="why-title" className="mt-2 text-3xl text-white sm:text-4xl">
            {title}
          </h2>
          <span aria-hidden className="mt-5 block h-px w-24 bg-gold" />
          <p className="mt-5 max-w-md text-white/85">{subtitle}</p>
          <Link href={cta.href} className="btn-gold mt-8 px-7 py-3 text-base">
            {cta.label} <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </Reveal>
        <ul className="grid gap-5 sm:grid-cols-2">
          {points.map((point, i) => (
            <li key={point.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="flex h-full gap-4 rounded-card border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-btn">
                    <Check aria-hidden className="h-5 w-5 stroke-[3] text-white" />
                  </span>
                  <span>
                    <h3 className="font-heading text-lg text-gold-light">{point.title}</h3>
                    <p className="mt-1 text-sm text-white/80">{point.description}</p>
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
