import type { Metadata } from "next";
import { CheckoutView } from "@/components/cart/CheckoutView";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        title="Checkout"
        tagline="Delivery, shipping terms and order summary"
        breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: "Checkout" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <CheckoutView />
        </Container>
      </section>
    </>
  );
}
