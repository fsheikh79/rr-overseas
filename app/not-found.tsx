import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";

export default function NotFound() {
  return (
    <section className="bg-hero py-24">
      <Container className="text-center">
        <SectionTitle
          as="h1"
          title="Page Coming Soon"
          tagline="This page is part of an upcoming build phase."
        />
        <Link href="/" className="btn-gold mt-8">
          Back to Home
        </Link>
      </Container>
    </section>
  );
}
