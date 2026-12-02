import { Container } from "@/components/ui/Container";
import { ProductCardSkeleton, Skeleton } from "@/components/ui/Skeleton";

/** Route-level loading skeleton shown during client navigation. */
export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="py-16">
      <Container>
        <Skeleton className="mx-auto h-9 w-64" />
        <Skeleton className="mx-auto mt-3 h-5 w-80 max-w-full" />
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </Container>
    </div>
  );
}
