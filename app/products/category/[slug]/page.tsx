import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CategoryTabs } from "@/components/products/CategoryTabs";
import { ListingFallback } from "@/components/products/ListingFallback";
import { ProductListing } from "@/components/products/ProductListing";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCategories, getCategoryBySlug, getProductsByCategory } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategoryBySlug((await params).slug);
  if (!category) return {};
  return pageMetadata({
    title: category.name,
    description: category.description,
    path: `/products/category/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug((await params).slug);
  if (!category) notFound();

  return (
    <>
      <PageHeader
        title={category.name}
        tagline={category.shortDescription}
        breadcrumbs={[{ label: "Products", href: "/products" }, { label: category.name }]}
      >
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted sm:text-base">
          {category.description}
        </p>
        <CategoryTabs active={category.slug} />
      </PageHeader>
      <section className="py-10 sm:py-14">
        <Container>
          <Suspense fallback={<ListingFallback products={getProductsByCategory(category.slug)} />}>
            <ProductListing category={category.slug} />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
