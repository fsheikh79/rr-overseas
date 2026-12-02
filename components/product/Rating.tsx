import type { CSSProperties } from "react";

export function Rating({ value, count }: { value: number; count?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs text-muted">
      <span aria-hidden className="rating-stars" style={{ "--rating": value } as CSSProperties} />
      <span className="sr-only">Rated {value} out of 5</span>
      <span aria-hidden>{value.toFixed(1)}</span>
      {count !== undefined && <span>({count})</span>}
    </span>
  );
}
