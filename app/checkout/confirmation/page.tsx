import type { Metadata } from "next";
import { OrderConfirmation } from "@/components/cart/OrderConfirmation";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Order Confirmed", noIndex: true });

export default function ConfirmationPage() {
  return (
    <>
      <PageHeader
        title="Order Confirmed"
        breadcrumbs={[{ label: "Cart", href: "/cart" }, { label: "Order confirmed" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <OrderConfirmation />
        </Container>
      </section>
    </>
  );
}
