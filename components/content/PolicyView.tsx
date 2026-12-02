import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";
import type { PolicyPage } from "@/types";

/** Shared layout for Privacy, Terms and Shipping policy pages. */
export function PolicyView({ policy }: { policy: PolicyPage }) {
  return (
    <>
      <PageHeader
        title={policy.title}
        tagline={policy.tagline}
        breadcrumbs={[{ label: policy.title }]}
      />
      <section className="py-12 sm:py-16">
        <Container className="grid max-w-5xl gap-10 lg:grid-cols-[14rem_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28 rounded-card bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                On this page
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {policy.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-forest hover:underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
          <article className="rounded-card bg-white p-6 leading-relaxed shadow-soft sm:p-10">
            <p className="text-sm text-muted">
              Last updated: <time dateTime={policy.updatedAt}>{formatDate(policy.updatedAt)}</time>
            </p>
            <p className="mt-4 text-lg text-ink/90">{policy.intro}</p>
            {policy.sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="scroll-mt-28"
              >
                <h2 id={`${s.id}-title`} className="mt-8 mb-3 text-2xl">
                  {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 32)} className="mb-3 text-ink/90">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="list-disc space-y-1.5 pl-6 text-ink/90 marker:text-gold">
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <h2 className="mt-10 mb-3 text-2xl">Contact</h2>
            <p className="text-ink/90">
              {siteConfig.name}, {siteConfig.location}.{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-forest underline"
              >
                {siteConfig.email}
              </a>
            </p>
          </article>
        </Container>
      </section>
    </>
  );
}
