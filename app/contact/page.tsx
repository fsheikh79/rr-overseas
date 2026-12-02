import { Clock, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact RR Overseas in ${siteConfig.location} for wholesale, export and private label enquiries.`,
  path: "/contact",
});

const { address } = siteConfig;
const fullAddress = `${address.street}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}`;
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(`${address.city}, ${address.state}, ${address.country}`)}&z=12&output=embed`;

export default function ContactPage() {
  const details: {
    icon: LucideIcon;
    label: string;
    value: string;
    href?: string;
    external?: boolean;
  }[] = [
    { icon: MapPin, label: "Visit us", value: fullAddress },
    { icon: Phone, label: "Call us", value: siteConfig.phone, href: siteConfig.phoneHref },
    { icon: Mail, label: "Email us", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "Chat with our export desk",
      href: whatsappLink(siteConfig.whatsappNumber, siteConfig.whatsappMessage),
      external: true,
    },
    { icon: Clock, label: "Business hours", value: siteConfig.businessHours },
  ];

  return (
    <>
      <PageHeader
        title="Contact Us"
        tagline="We'd love to hear about your market"
        breadcrumbs={[{ label: "Contact Us" }]}
      />
      <section className="py-10 sm:py-14">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            <ul className="space-y-3">
              {details.map(({ icon: Icon, label, value, href, external }) => (
                <li
                  key={label}
                  className="flex items-start gap-4 rounded-card bg-white p-4 shadow-soft"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold-ink">
                    <Icon aria-hidden className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-heading font-semibold text-forest">{label}</span>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="text-sm text-ink underline-offset-2 hover:text-forest hover:underline"
                      >
                        {value}
                        {external && <span className="sr-only"> (opens in a new tab)</span>}
                      </a>
                    ) : (
                      <span className="block text-sm text-ink">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <div className="rounded-card bg-green-band p-5 text-white">
              <p className="font-heading text-lg">Need pricing fast?</p>
              <p className="mt-1 text-sm text-white/85">
                Send product, quantity and destination through our quote form for a reply within one
                business day.
              </p>
              <Link href="/quote" className="btn-gold mt-4">
                Get a Quote
              </Link>
            </div>
          </div>

          <div className="rounded-card bg-white p-5 shadow-soft sm:p-8">
            <h2 className="text-2xl">Send us a message</h2>
            <p className="mt-1 mb-6 text-sm text-muted">Fields marked * are required.</p>
            <ContactForm />
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-title" className="pb-14">
        <Container>
          <h2 id="map-title" className="sr-only">
            Location map
          </h2>
          <div className="overflow-hidden rounded-card shadow-soft">
            <iframe
              title={`Map showing RR Overseas in ${address.city}, ${address.state}`}
              src={MAP_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-80 w-full border-0 sm:h-[26rem]"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
