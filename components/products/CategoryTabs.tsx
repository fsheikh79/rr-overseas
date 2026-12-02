import Link from "next/link";
import { getCategories } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Category pills linking between the listing pages. */
export function CategoryTabs({ active }: { active?: string }) {
  const tabs = [
    { slug: undefined, label: "All Products", href: "/products" },
    ...getCategories().map((c) => ({
      slug: c.slug,
      label: c.name,
      href: `/products/category/${c.slug}`,
    })),
  ];
  return (
    <nav aria-label="Product categories" className="mt-6">
      <ul className="flex flex-wrap justify-center gap-2">
        {tabs.map((tab) => {
          const current = tab.slug === active;
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "inline-block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  current
                    ? "bg-forest text-white"
                    : "bg-white/80 text-forest shadow-soft hover:bg-white",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
