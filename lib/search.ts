import Fuse from "fuse.js";
import type { Product } from "@/types";

/** Builds a Fuse index for instant product search. */
export function createProductSearch(products: Product[]) {
  return new Fuse(products, {
    keys: [
      { name: "name", weight: 0.5 },
      { name: "tags", weight: 0.2 },
      { name: "categorySlug", weight: 0.1 },
      { name: "shortDescription", weight: 0.1 },
      { name: "ingredients", weight: 0.05 },
      { name: "keyIngredients", weight: 0.1 },
    ],
    // Tolerates typos such as "alovera" or "bentonit".
    threshold: 0.4,
    ignoreLocation: true,
  });
}
