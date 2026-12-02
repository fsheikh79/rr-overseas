import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { getHomepageContent } from "@/lib/data";

export function TrustStrip() {
  const items = getHomepageContent().trustStrip;
  return (
    <section aria-label="Why partners trust us" className="border-y border-gold/25 bg-trust">
      <ul className="mx-auto grid max-w-site grid-cols-2 gap-y-6 px-4 py-7 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((item, i) => (
          <li
            key={item.title}
            className={
              "flex flex-col items-center justify-center gap-2 px-3 text-center sm:flex-row sm:gap-3 sm:text-left " +
              (i % 2 === 1 ? "border-l border-gold/60 " : "") +
              (i === 2 ? "lg:border-l lg:border-gold/60" : "")
            }
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold text-forest">
              <DynamicIcon name={item.icon} className="h-6 w-6 stroke-[1.5]" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-[0.95rem] font-semibold text-forest sm:text-base">
                {item.title}
              </span>
              <span className="block text-xs text-muted sm:text-sm">{item.description}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
