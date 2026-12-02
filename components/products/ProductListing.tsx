"use client";

import { SearchX, Search, SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, useTransition } from "react";
import { Sheet } from "@/components/ui/Sheet";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { useCurrency } from "@/hooks/use-currency";
import {
  getCategoryBySlug,
  getCertifications,
  getProducts,
  getProductsByCategory,
} from "@/lib/data";
import {
  activeFilterCount,
  filterProducts,
  LIST_FILTERS,
  PAGE_SIZE,
  parseFilters,
  PRICE_RANGES,
  serializeFilters,
  SORT_OPTIONS,
  type FilterState,
  type ListFilterKey,
} from "@/lib/product-filters";
import { createProductSearch } from "@/lib/search";
import { cn } from "@/lib/utils";
import { FilterPanel } from "./FilterPanel";
import { Pagination } from "./Pagination";
import { ProductGrid } from "./ProductGrid";

/**
 * Filterable product listing. All state lives in the URL query string, so any
 * filtered view can be bookmarked or shared.
 */
export function ProductListing({ category }: { category?: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const searchId = useId();
  const sortId = useId();

  const state = useMemo(() => parseFilters(new URLSearchParams(params.toString())), [params]);
  const base = useMemo(
    () => (category ? getProductsByCategory(category) : getProducts()),
    [category],
  );
  const fuse = useMemo(() => createProductSearch(base), [base]);
  const results = useMemo(() => filterProducts(base, state, fuse), [base, state, fuse]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const page = Math.min(state.page, totalPages);
  const visible = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const filterCount = activeFilterCount(state);

  const navigate = (next: FilterState) => {
    const qs = serializeFilters(next);
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };
  /** Any filter change returns to page 1. */
  const update = (patch: Partial<FilterState>) => navigate({ ...state, page: 1, ...patch });
  const toggle = (key: ListFilterKey, value: string) => {
    const current = state[key] as string[];
    update({
      [key]: current.includes(value) ? current.filter((v) => v !== value) : [...current, value],
    });
  };
  const clearAll = () =>
    navigate({ ...parseFilters(new URLSearchParams()), sort: state.q ? "featured" : state.sort });

  // Search box: local state, debounced into the URL; follows back/forward.
  const [query, setQuery] = useState(state.q);
  const [syncedQ, setSyncedQ] = useState(state.q);
  if (state.q !== syncedQ) {
    setSyncedQ(state.q);
    setQuery(state.q);
  }
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed === state.q) return;
    const t = window.setTimeout(() => {
      setSyncedQ(trimmed);
      navigate({ ...state, page: 1, q: trimmed, sort: trimmed ? "relevance" : "featured" });
    }, 300);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only the typed query should trigger
  }, [query]);

  const goToPage = (p: number) => {
    navigate({ ...state, page: p });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    resultsRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const panelProps = {
    state,
    onToggle: toggle,
    onChange: update,
    showCategories: !category,
    products: base,
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
      <aside aria-label="Product filters" className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-card bg-white p-5 shadow-soft">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg">Filters</h2>
            {filterCount > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-gold-ink underline-offset-2 hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
          <FilterPanel {...panelProps} idPrefix="side" />
        </div>
      </aside>

      <div ref={resultsRef} className="min-w-0 scroll-mt-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor={searchId} className="sr-only">
              Search products
            </label>
            <Search
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, ingredient or benefit…"
              className="w-full rounded-full border border-gold/40 bg-white py-2.5 pr-4 pl-10 text-sm shadow-soft outline-none focus:border-forest focus:ring-2 focus:ring-gold/50"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-4 py-2.5 text-sm font-semibold text-forest shadow-soft lg:hidden"
            >
              <SlidersHorizontal aria-hidden className="h-4 w-4" />
              Filters
              {filterCount > 0 && (
                <span className="rounded-full bg-forest px-1.5 text-xs text-white">
                  {filterCount}
                </span>
              )}
            </button>
            <label htmlFor={sortId} className="sr-only">
              Sort by
            </label>
            <select
              id={sortId}
              value={state.sort}
              onChange={(e) => update({ sort: e.target.value as FilterState["sort"] })}
              className="flex-1 rounded-full border border-gold/40 bg-white py-2.5 pr-8 pl-4 text-sm text-forest shadow-soft outline-none focus:ring-2 focus:ring-gold/50 sm:flex-none"
            >
              {SORT_OPTIONS.filter((o) => o.id !== "relevance" || state.q).map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <p aria-live="polite" className="mr-2 text-sm text-muted">
            {results.length === 1 ? "1 product" : `${results.length} products`}
            {state.q && (
              <>
                {" "}
                for <strong className="text-forest">&ldquo;{state.q}&rdquo;</strong>
              </>
            )}
          </p>
          <ActiveFilters state={state} onToggle={toggle} onChange={update} onClear={clearAll} />
        </div>

        <div className="mt-6">
          {isPending ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-busy="true">
              {Array.from({ length: Math.min(PAGE_SIZE, Math.max(visible.length, 3)) }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : visible.length > 0 ? (
            <ProductGrid products={visible} />
          ) : (
            <EmptyState onClear={clearAll} hasQuery={Boolean(state.q)} />
          )}
        </div>

        {totalPages > 1 && !isPending && (
          <Pagination page={page} totalPages={totalPages} onChange={goToPage} />
        )}
      </div>

      <Sheet
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Filters"
        variant="left"
        footer={
          <div className="flex gap-3">
            <button
              type="button"
              onClick={clearAll}
              disabled={filterCount === 0}
              className="flex-1 rounded-full border border-forest/30 px-4 py-2.5 text-sm font-semibold text-forest disabled:opacity-50"
            >
              Clear all
            </button>
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn-green flex-1">
              Show {results.length} products
            </button>
          </div>
        }
      >
        <FilterPanel {...panelProps} idPrefix="drawer" />
      </Sheet>
    </div>
  );
}

interface ActiveFiltersProps {
  state: FilterState;
  onToggle: (key: ListFilterKey, value: string) => void;
  onChange: (patch: Partial<FilterState>) => void;
  onClear: () => void;
}

function ActiveFilters({ state, onToggle, onChange, onClear }: ActiveFiltersProps) {
  const { format } = useCurrency();
  const labelFor = (key: ListFilterKey, value: string) => {
    if (key === "categories") return getCategoryBySlug(value)?.name ?? value;
    if (key === "certifications")
      return getCertifications().find((c) => c.id === value)?.shortName ?? value;
    return value;
  };
  const range = PRICE_RANGES.find((r) => r.id === state.price);

  const chips = [
    ...LIST_FILTERS.flatMap(({ key }) =>
      (state[key] as string[]).map((value) => ({
        id: `${key}-${value}`,
        label: labelFor(key, value),
        remove: () => onToggle(key, value),
      })),
    ),
    ...(range
      ? [
          {
            id: "price",
            label:
              range.max === Infinity
                ? `${format(range.min)}+`
                : `${format(range.min)} – ${format(range.max)}`,
            remove: () => onChange({ price: null }),
          },
        ]
      : []),
    ...(state.minRating
      ? [
          {
            id: "rating",
            label: `${state.minRating}★ & up`,
            remove: () => onChange({ minRating: null }),
          },
        ]
      : []),
  ];

  if (chips.length === 0) return null;
  return (
    <>
      <ul className="flex flex-wrap gap-2" aria-label="Active filters">
        {chips.map((chip) => (
          <li key={chip.id}>
            <button
              type="button"
              onClick={chip.remove}
              className="inline-flex items-center gap-1.5 rounded-full bg-fresh/60 px-3 py-1 text-xs font-medium text-forest hover:bg-fresh"
              aria-label={`Remove filter: ${chip.label}`}
            >
              {chip.label}
              <X aria-hidden className="h-3 w-3" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClear}
        className="text-xs font-semibold text-gold-ink underline-offset-2 hover:underline"
      >
        Clear all
      </button>
    </>
  );
}

function EmptyState({ onClear, hasQuery }: { onClear: () => void; hasQuery: boolean }) {
  return (
    <div className="flex flex-col items-center rounded-card bg-white px-6 py-14 text-center shadow-soft">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-pale">
        <SearchX aria-hidden className="h-8 w-8 text-gold-ink" />
      </span>
      <h2 className="mt-4 text-xl">No products found</h2>
      <p className="mt-2 max-w-md text-sm text-muted">
        {hasQuery
          ? "Try a different spelling or a broader term, or clear your filters."
          : "No products match all of the selected filters. Try removing one."}
      </p>
      <button type="button" onClick={onClear} className={cn("btn-green mt-6")}>
        Clear search and filters
      </button>
    </div>
  );
}
