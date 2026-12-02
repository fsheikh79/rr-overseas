import { cn } from "@/lib/utils";

/** Shimmering placeholder block (opacity pulse only). */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-card bg-fresh/50", className)} />;
}

/** Skeleton matching ProductCard proportions. */
export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-card bg-white shadow-soft">
      <Skeleton className="aspect-square rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-4/5" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}
