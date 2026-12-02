"use client";

import { Minus, Plus } from "lucide-react";
import { useId } from "react";

interface QuantityInputProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  /** Visually hide the label. */
  hideLabel?: boolean;
  step?: number;
}

/** Number input with − / + buttons; never goes below 1. */
export function QuantityInput({ value, onChange, label, hideLabel, step = 1 }: QuantityInputProps) {
  const id = useId();
  const set = (n: number) => onChange(Math.max(1, Math.round(n) || 1));
  const button =
    "flex h-10 w-10 shrink-0 items-center justify-center text-forest hover:bg-pale disabled:opacity-40";
  return (
    <div>
      <label
        htmlFor={id}
        className={hideLabel ? "sr-only" : "mb-1.5 block text-sm font-semibold text-forest"}
      >
        {label}
      </label>
      <div className="inline-flex items-center overflow-hidden rounded-full border border-gold/40 bg-white">
        <button
          type="button"
          className={button}
          onClick={() => set(value - step)}
          disabled={value <= 1}
          aria-label="Decrease quantity"
        >
          <Minus aria-hidden className="h-4 w-4" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={1}
          value={value}
          onChange={(e) => set(Number(e.target.value))}
          className="w-20 [appearance:textfield] bg-transparent text-center text-sm font-semibold text-forest outline-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          type="button"
          className={button}
          onClick={() => set(value + step)}
          aria-label="Increase quantity"
        >
          <Plus aria-hidden className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
