import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Your Cart", noIndex: true });

export default function CartPage() {
  return (
    <>
      <PageHeader
        title="Your Cart"
        tagline="Review quantities, MOQ and bulk pricing"
        breadcrumbs={[{ label: "Cart" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <CartView />
        </Container>
      </section>
    </>
  );
}
