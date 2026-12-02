import type { Metadata } from "next";
import { CompareView } from "@/components/compare/CompareView";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Compare Products",
  robots: { index: false },
};

export default function ComparePage() {
  return (
    <>
      <PageHeader
        title="Compare Products"
        tagline="Up to four products side by side"
        breadcrumbs={[{ label: "Compare" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <CompareView />
        </Container>
      </section>
    </>
  );
}
