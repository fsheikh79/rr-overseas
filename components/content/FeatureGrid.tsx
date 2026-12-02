import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { Feature } from "@/types";

interface FeatureGridProps {
  items: Feature[];
  columns?: 2 | 3 | 4;
  className?: string;
}

const COLS = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Icon cards for features, services or values. */
export function FeatureGrid({ items, columns = 4, className }: FeatureGridProps) {
  return (
    <ul className={cn("grid gap-5", COLS[columns], className)}>
      {items.map((item, i) => (
        <li key={item.title}>
          <Reveal delay={i * 0.06} className="h-full">
            <div className="h-full rounded-card bg-white p-6 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-pale text-gold-ink">
                <DynamicIcon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{item.description}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
