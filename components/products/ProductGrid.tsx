import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

/** Responsive product grid used by listing pages, wishlist and search results. */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
          />
        </li>
      ))}
    </ul>
  );
}
