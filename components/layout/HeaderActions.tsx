"use client";

import { GitCompareArrows, Heart, ShoppingBag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useHydrated } from "@/hooks/use-hydrated";
import { selectCartCount, useCartStore } from "@/store/cart";
import { useCompareStore } from "@/store/compare";
import { useWishlistStore } from "@/store/wishlist";

/** Live counts for header icons; zero until hydrated to avoid SSR mismatch. */
export function useHeaderCounts() {
  const hydrated = useHydrated();
  const cart = useCartStore(selectCartCount);
  const wishlist = useWishlistStore((s) => s.ids.length);
  const compare = useCompareStore((s) => s.ids.length);
  return hydrated ? { cart, wishlist, compare } : { cart: 0, wishlist: 0, compare: 0 };
}

interface CountLinkProps {
  href: string;
  label: string;
  icon: LucideIcon;
  count: number;
  className?: string;
}

export function CountLink({ href, label, icon: Icon, count, className }: CountLinkProps) {
  return (
    <Link
      href={href}
      className={`relative rounded-full p-2 text-forest hover:bg-pale ${className ?? ""}`}
      aria-label={`${label}${count ? `, ${count} item${count > 1 ? "s" : ""}` : ""}`}
    >
      <Icon aria-hidden className="h-5 w-5" />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -top-0.5 -right-0.5 flex h-[1.1rem] min-w-[1.1rem] items-center justify-center rounded-full bg-gold-dark px-1 text-[0.65rem] font-bold text-white"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

export function HeaderActions() {
  const counts = useHeaderCounts();
  return (
    <>
      <CountLink
        href="/wishlist"
        label="Wishlist"
        icon={Heart}
        count={counts.wishlist}
        className="hidden sm:inline-flex"
      />
      <CountLink
        href="/compare"
        label="Compare"
        icon={GitCompareArrows}
        count={counts.compare}
        className="hidden sm:inline-flex"
      />
      <CountLink href="/cart" label="Cart" icon={ShoppingBag} count={counts.cart} />
    </>
  );
}
