import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Get a Quote",
  description:
    "Request wholesale and export pricing for WRAQAH beauty-care products, with private label and sample options.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Get a Quote"
        tagline="Wholesale, export and private label pricing within one business day"
        breadcrumbs={[{ label: "Get a Quote" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          {/* The form reads ?product=…&qty=… to pre-fill, so it renders on the client. */}
          <Suspense fallback={<Skeleton className="mx-auto h-[36rem] max-w-3xl" />}>
            <QuoteForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
