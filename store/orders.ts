import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CurrencyCode, IncotermCode, ShippingMode } from "@/types";
import { persistOptions } from "./persist";

/** Snapshot of a demo order, shown on the confirmation page. */
export interface DemoOrder {
  number: string;
  placedAt: string;
  currency: CurrencyCode;
  contact: { company: string; name: string; email: string; phone: string };
  address: {
    line1: string;
    line2?: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  shipping: { mode: ShippingMode; incoterm: IncotermCode; transitDays?: string };
  lines: { name: string; variant: string; quantity: number; lineTotalINR: number }[];
  totals: { subtotalINR: number; shippingINR: number; totalINR: number };
}

interface OrdersState {
  lastOrder: DemoOrder | null;
  setLastOrder: (order: DemoOrder) => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      lastOrder: null,
      setLastOrder: (lastOrder) => set({ lastOrder }),
    }),
    persistOptions<OrdersState>("orders"),
  ),
);
