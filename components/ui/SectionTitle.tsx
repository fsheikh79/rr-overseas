import { cn } from "@/lib/utils";

interface SectionTitleProps {
  id?: string;
  title: string;
  tagline?: string;
  as?: "h1" | "h2";
  className?: string;
}

/** Centered heading flanked by 1px gold divider lines, with optional italic tagline. */
export function SectionTitle({ id, title, tagline, as: Tag = "h2", className }: SectionTitleProps) {
  return (
    <div className={cn("text-center", className)}>
      <div className="flex items-center justify-center gap-4">
        <span aria-hidden className="h-px w-10 bg-gold sm:w-20" />
        <Tag id={id} className="text-2xl sm:text-3xl lg:text-4xl">
          {title}
        </Tag>
        <span aria-hidden className="h-px w-10 bg-gold sm:w-20" />
      </div>
      {tagline && (
        <p className="mt-2 font-tagline text-lg text-muted italic sm:text-xl">{tagline}</p>
      )}
    </div>
  );
}
