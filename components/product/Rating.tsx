import { Star } from "lucide-react";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted">
      <span className="flex" aria-hidden>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={
              i <= Math.round(value)
                ? "h-3.5 w-3.5 fill-gold text-gold"
                : "h-3.5 w-3.5 text-gold/40"
            }
          />
        ))}
      </span>
      <span className="sr-only">Rated {value} out of 5</span>
      <span aria-hidden>{value.toFixed(1)}</span>
      {count !== undefined && <span>({count})</span>}
    </span>
  );
}
