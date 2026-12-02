import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  /** Load the first card's image eagerly: it is the listing page's LCP image. */
  priorityFirst?: boolean;
}

/** Responsive product grid used by listing pages, wishlist and search results. */
export function ProductGrid({ products, priorityFirst = false }: ProductGridProps) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product, i) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            priority={priorityFirst && i === 0}
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
          />
        </li>
      ))}
    </ul>
  );
}
