import { getCategoryBySlug, getProductBySlug, getProducts, getStartingPrice } from "@/lib/data";
import { OG_SIZE, ogCard } from "@/lib/og";
import { formatMoq } from "@/lib/pricing";

export const alt = "Product overview";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProductBySlug((await params).slug);
  if (!product) throw new Error("Unknown product");
  return ogCard({
    eyebrow: getCategoryBySlug(product.categorySlug)?.name ?? "WRAQAH",
    title: product.name,
    subtitle: `From INR ${getStartingPrice(product).toLocaleString("en-IN")} · MOQ ${formatMoq(product)}`,
    image: product.images[0].src,
  });
}
