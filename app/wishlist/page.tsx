import type { Metadata } from "next";
import { WishlistView } from "@/components/products/WishlistView";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Wishlist", noIndex: true });

export default function WishlistPage() {
  return (
    <>
      <PageHeader
        title="Your Wishlist"
        tagline="Products you've saved for later"
        breadcrumbs={[{ label: "Wishlist" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <WishlistView />
        </Container>
      </section>
    </>
  );
}
