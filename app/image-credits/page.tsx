import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getImageCredits } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Image Credits",
  description: "Sources and licences for the photography used on this site.",
  path: "/image-credits",
});

export default function ImageCreditsPage() {
  const credits = getImageCredits();
  return (
    <>
      <PageHeader
        title="Image Credits"
        tagline="Photography from Wikimedia Commons contributors"
        breadcrumbs={[{ label: "Image Credits" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <p className="mx-auto mb-8 max-w-2xl text-center text-sm text-muted">
            The demo photos on this site are freely licensed images from Wikimedia Commons. They
            were cropped and resized to fit. Follow each source link for the full licence terms.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {credits.map((c) => (
              <li key={c.image} className="flex gap-3 rounded-card bg-white p-3 shadow-soft">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-pale">
                  <Image src={c.image} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <div className="min-w-0 text-xs">
                  <a
                    href={c.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="line-clamp-2 font-semibold text-forest hover:underline"
                  >
                    {c.title}
                  </a>
                  <p className="mt-1 line-clamp-1 text-muted">By {c.author}</p>
                  <p className="text-muted">{c.license}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
