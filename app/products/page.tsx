import type { Metadata } from "next";
import { Suspense } from "react";
import { CategoryTabs } from "@/components/products/CategoryTabs";
import { ListingFallback } from "@/components/products/ListingFallback";
import { ProductListing } from "@/components/products/ProductListing";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProducts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Products",
  description:
    "Browse WRAQAH aloe vera gel, bentonite clay, skin care, hair care and herbal beauty products for wholesale and export.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our Products"
        tagline="Premium Indian beauty care, ready for global markets"
        breadcrumbs={[{ label: "Products" }]}
      >
        <CategoryTabs />
      </PageHeader>
      <section className="py-10 sm:py-14">
        <Container>
          <Suspense fallback={<ListingFallback products={getProducts()} />}>
            <ProductListing />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
