import type Fuse from "fuse.js";
import { getStartingPrice } from "@/lib/data";
import type { Product, SkinType } from "@/types";

export const PAGE_SIZE = 9;

/** Price bands in INR; labels are formatted in the visitor's currency. */
export const PRICE_RANGES = [
  { id: "0-250", min: 0, max: 250 },
  { id: "250-500", min: 250, max: 500 },
  { id: "500-1000", min: 500, max: 1000 },
  { id: "1000-", min: 1000, max: Infinity },
] as const;

export const RATING_OPTIONS = [4.5, 4] as const;

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "relevance", label: "Best match" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
  { id: "newest", label: "Newest" },
] as const;
export type SortId = (typeof SORT_OPTIONS)[number]["id"];

export interface FilterState {
  q: string;
  categories: string[];
  price: string | null;
  skinTypes: SkinType[];
  ingredients: string[];
  certifications: string[];
  minRating: number | null;
  sort: SortId;
  page: number;
}

/** Multi-value filters: URL key and state key. */
export const LIST_FILTERS = [
  { param: "category", key: "categories" },
  { param: "skin", key: "skinTypes" },
  { param: "ingredient", key: "ingredients" },
  { param: "cert", key: "certifications" },
] as const;
export type ListFilterKey = (typeof LIST_FILTERS)[number]["key"];

const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

export function parseFilters(params: URLSearchParams): FilterState {
  const q = params.get("q")?.trim() ?? "";
  const sort = SORT_OPTIONS.find((o) => o.id === params.get("sort"))?.id;
  const rating = Number(params.get("rating"));
  const page = Number(params.get("page"));
  const price = params.get("price");
  return {
    q,
    categories: list(params.get("category")),
    price: PRICE_RANGES.some((r) => r.id === price) ? price : null,
    skinTypes: list(params.get("skin")) as SkinType[],
    ingredients: list(params.get("ingredient")),
    certifications: list(params.get("cert")),
    minRating: RATING_OPTIONS.some((r) => r === rating) ? rating : null,
    sort: sort ?? (q ? "relevance" : "featured"),
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}

/** Serializes state to a query string, omitting defaults so URLs stay short. */
export function serializeFilters(state: FilterState) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  for (const { param, key } of LIST_FILTERS) {
    if (state[key].length) params.set(param, state[key].join(","));
  }
  if (state.price) params.set("price", state.price);
  if (state.minRating) params.set("rating", String(state.minRating));
  if (state.sort !== (state.q ? "relevance" : "featured")) params.set("sort", state.sort);
  if (state.page > 1) params.set("page", String(state.page));
  return params.toString();
}

export const activeFilterCount = (s: FilterState) =>
  LIST_FILTERS.reduce((n, { key }) => n + s[key].length, 0) +
  Number(Boolean(s.price)) +
  Number(Boolean(s.minRating));

const anyOf = <T>(selected: T[], values: T[]) =>
  selected.length === 0 || selected.some((v) => values.includes(v));

/** Applies search, filters and sort. Returns all matches (unpaginated). */
export function filterProducts(products: Product[], s: FilterState, fuse: Fuse<Product>) {
  const searched = s.q ? fuse.search(s.q).map((r) => r.item) : products;
  const range = PRICE_RANGES.find((r) => r.id === s.price);
  const matches = searched.filter(
    (p) =>
      anyOf(s.categories, [p.categorySlug]) &&
      anyOf(s.skinTypes, p.skinTypes) &&
      anyOf(s.ingredients, p.keyIngredients) &&
      anyOf(s.certifications, p.certificationIds) &&
      (!s.minRating || p.rating >= s.minRating) &&
      (!range || (getStartingPrice(p) >= range.min && getStartingPrice(p) < range.max)),
  );

  const sorted = [...matches];
  switch (s.sort) {
    case "price-asc":
      return sorted.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    case "price-desc":
      return sorted.sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case "newest":
      return sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "featured":
      return sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    default:
      return sorted; // relevance: Fuse order
  }
}
