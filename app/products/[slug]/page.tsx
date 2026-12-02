import { Check, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { RecentlyViewed } from "@/components/home/RecentlyViewed";
import { ProductOverview } from "@/components/product/ProductOverview";
import { TierTable } from "@/components/product/TierTable";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import {
  getCategoryBySlug,
  getCertificationsByIds,
  getProductBySlug,
  getProducts,
  getRelatedProducts,
} from "@/lib/data";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.images[0].src, width: 1200, height: 1200 }],
    },
  };
}

/** schema.org Product markup for rich search results. */
function productJsonLd(product: NonNullable<ReturnType<typeof getProductBySlug>>) {
  const url = `${siteConfig.url}/products/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.variants[0].sku,
    brand: { "@type": "Brand", name: product.brand },
    image: product.images.map((img) => `${siteConfig.url}${img.src}`),
    url,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: Math.min(...product.variants.map((v) => v.priceINR)),
      highPrice: Math.max(...product.variants.map((v) => v.priceINR)),
      offerCount: product.variants.length,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: siteConfig.name },
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();
  const category = getCategoryBySlug(product.categorySlug);
  const certifications = getCertificationsByIds(product.certificationIds);
  const related = getRelatedProducts(product);

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD must be inlined; content is our own static data.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd(product)).replace(/</g, "\\u003c"),
        }}
      />
      <section className="bg-hero pt-6 pb-12 sm:pb-16">
        <Container>
          <Breadcrumbs
            items={[
              { label: "Products", href: "/products" },
              ...(category
                ? [{ label: category.name, href: `/products/category/${category.slug}` }]
                : []),
              { label: product.name },
            ]}
          />
          <div className="mt-6">
            <ProductOverview product={product} />
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="space-y-10">
            <Block title="Description">
              <p className="leading-relaxed">{product.description}</p>
            </Block>
            <Block title="Key benefits">
              <ul className="grid gap-2 sm:grid-cols-2">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                    {b}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Ingredients">
              <p className="leading-relaxed text-muted">{product.ingredients.join(", ")}.</p>
            </Block>
            {product.howToUse && (
              <Block title="How to use">
                <p className="leading-relaxed">{product.howToUse}</p>
              </Block>
            )}
            <Block title="Bulk pricing">
              <p className="mb-4 text-sm text-muted">
                Minimum order quantity is counted across all sizes of this product. Prices are per
                pack and shown in your selected currency.
              </p>
              <TierTable product={product} />
            </Block>
          </div>

          <div className="space-y-10">
            <Block title="Specifications">
              <dl className="divide-y divide-gold/20 overflow-hidden rounded-card border border-gold/30 bg-white text-sm">
                {[
                  { label: "Brand", value: product.brand },
                  ...product.specs,
                  { label: "Skin type", value: product.skinTypes.join(", ") },
                  { label: "Sizes", value: product.variants.map((v) => v.label).join(", ") },
                ].map((row) => (
                  <div key={row.label} className="grid grid-cols-[9rem_1fr] gap-3 px-4 py-3">
                    <dt className="font-semibold text-forest">{row.label}</dt>
                    <dd className="text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Block>
            <Block title="Packaging options">
              <ul className="flex flex-wrap gap-2">
                {product.packaging.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-gold/40 bg-white px-3 py-1.5 text-sm text-forest"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Certifications">
              <ul className="grid gap-3 sm:grid-cols-2">
                {certifications.map((c) => (
                  <li
                    key={c.id}
                    className="flex items-start gap-3 rounded-card bg-white p-3 shadow-soft"
                  >
                    <ShieldCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-gold-ink" />
                    <span>
                      <span className="block text-sm font-semibold text-forest">{c.name}</span>
                      <span className="block text-xs text-muted">{c.issuer}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <ProductCarousel
          id="related-products"
          title="Related Products"
          subtitle={`More from ${category?.name ?? "this range"}`}
          products={related}
        />
      )}
      <RecentlyViewed title="Recently Viewed" excludeId={product.id} />
    </>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 flex items-center gap-3 text-2xl">
        {title}
        <span aria-hidden className="h-px flex-1 bg-gold/40" />
      </h2>
      {children}
    </div>
  );
}
