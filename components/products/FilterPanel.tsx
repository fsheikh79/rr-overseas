"use client";

import { Check } from "lucide-react";
import type { ReactNode } from "react";
import type { Product } from "@/types";
import { useCurrency } from "@/hooks/use-currency";
import { getCategories, getProductFacets } from "@/lib/data";
import {
  PRICE_RANGES,
  RATING_OPTIONS,
  type FilterState,
  type ListFilterKey,
} from "@/lib/product-filters";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  state: FilterState;
  onToggle: (key: ListFilterKey, value: string) => void;
  onChange: (patch: Partial<FilterState>) => void;
  /** Hide the category group (category pages fix the category). */
  showCategories?: boolean;
  /** Prefix for input ids, so two panels can coexist. */
  idPrefix: string;
  /** Products being browsed; facet options come from these. */
  products: Product[];
}

export function FilterPanel({
  state,
  onToggle,
  onChange,
  showCategories = true,
  idPrefix,
  products,
}: FilterPanelProps) {
  const facets = getProductFacets(products);
  const { format } = useCurrency();

  return (
    <div className="space-y-6">
      {showCategories && (
        <Group legend="Category">
          {getCategories().map((c) => (
            <CheckOption
              key={c.slug}
              id={`${idPrefix}-cat-${c.slug}`}
              label={c.name}
              checked={state.categories.includes(c.slug)}
              onChange={() => onToggle("categories", c.slug)}
            />
          ))}
        </Group>
      )}

      <Group legend="Price">
        {[
          { id: null, label: "Any price" },
          ...PRICE_RANGES.map((r) => ({
            id: r.id as string | null,
            label:
              r.max === Infinity
                ? `${format(r.min)} & above`
                : r.min === 0
                  ? `Under ${format(r.max)}`
                  : `${format(r.min)} – ${format(r.max)}`,
          })),
        ].map((r) => (
          <RadioOption
            key={r.id ?? "any"}
            name={`${idPrefix}-price`}
            id={`${idPrefix}-price-${r.id ?? "any"}`}
            label={r.label}
            checked={state.price === r.id}
            onChange={() => onChange({ price: r.id })}
          />
        ))}
      </Group>

      <Group legend="Skin type">
        {facets.skinTypes.map((t) => (
          <CheckOption
            key={t}
            id={`${idPrefix}-skin-${t}`}
            label={t}
            checked={state.skinTypes.includes(t)}
            onChange={() => onToggle("skinTypes", t)}
          />
        ))}
      </Group>

      <Group legend="Key ingredient">
        {facets.ingredients.map((i) => (
          <CheckOption
            key={i}
            id={`${idPrefix}-ing-${i}`}
            label={i}
            checked={state.ingredients.includes(i)}
            onChange={() => onToggle("ingredients", i)}
          />
        ))}
      </Group>

      <Group legend="Certification">
        {facets.certifications.map((c) => (
          <CheckOption
            key={c.id}
            id={`${idPrefix}-cert-${c.id}`}
            label={c.shortName}
            checked={state.certifications.includes(c.id)}
            onChange={() => onToggle("certifications", c.id)}
          />
        ))}
      </Group>

      <Group legend="Customer rating">
        {[null, ...RATING_OPTIONS].map((r) => (
          <RadioOption
            key={r ?? "any"}
            name={`${idPrefix}-rating`}
            id={`${idPrefix}-rating-${r ?? "any"}`}
            label={r ? `${r} stars & up` : "Any rating"}
            checked={state.minRating === r}
            onChange={() => onChange({ minRating: r })}
          />
        ))}
      </Group>
    </div>
  );
}

function Group({ legend, children }: { legend: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-2 font-heading text-base font-semibold text-forest">{legend}</legend>
      <div className="space-y-1">{children}</div>
    </fieldset>
  );
}

interface OptionProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}

const optionClass =
  "flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2 text-sm text-ink hover:bg-pale has-focus-visible:ring-2 has-focus-visible:ring-gold";

function CheckOption({ id, label, checked, onChange }: OptionProps) {
  return (
    <label htmlFor={id} className={optionClass}>
      <input
        id={id}
        type="checkbox"
        className="peer sr-only"
        checked={checked}
        onChange={onChange}
      />
      <span
        aria-hidden
        className={cn(
          "flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border",
          checked ? "border-forest bg-forest text-white" : "border-forest/40 bg-white",
        )}
      >
        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
      {label}
    </label>
  );
}

function RadioOption({ id, label, checked, onChange, name }: OptionProps & { name: string }) {
  return (
    <label htmlFor={id} className={optionClass}>
      <input
        id={id}
        type="radio"
        name={name}
        className="sr-only"
        checked={checked}
        onChange={onChange}
      />
      <span
        aria-hidden
        className={cn(
          "flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border",
          checked ? "border-forest" : "border-forest/40 bg-white",
        )}
      >
        {checked && <span className="h-2.5 w-2.5 rounded-full bg-forest" />}
      </span>
      {label}
    </label>
  );
}
