import { Skeleton } from "@/components/ui/Skeleton";
import { PAGE_SIZE } from "@/lib/product-filters";
import type { Product } from "@/types";
import { ProductGrid } from "./ProductGrid";

/**
 * Server-rendered first page shown until the interactive listing (which reads
 * the URL) mounts: real products for crawlers, skeletons for the controls.
 */
export function ListingFallback({ products }: { products: Product[] }) {
  const firstPage = [...products]
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, PAGE_SIZE);
  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <Skeleton className="hidden h-[36rem] lg:block" />
      <div>
        <Skeleton className="h-11 rounded-full" />
        <Skeleton className="mt-4 h-4 w-28" />
        <div className="mt-6">
          <ProductGrid products={firstPage} />
        </div>
      </div>
    </div>
  );
}
