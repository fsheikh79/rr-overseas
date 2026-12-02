import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getDefaultCurrency } from "@/lib/data";
import type { CurrencyCode } from "@/types";
import { persistOptions } from "./persist";

interface CurrencyState {
  code: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
}

export const useCurrencyStore = create<CurrencyState>()(
  persist(
    (set) => ({
      code: getDefaultCurrency(),
      setCurrency: (code) => set({ code }),
    }),
    persistOptions<CurrencyState>("currency"),
  ),
);
