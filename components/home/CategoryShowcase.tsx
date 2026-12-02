import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCategories, getTopProductsInCategory } from "@/lib/data";
import { CategoryCard } from "./CategoryCard";

export function CategoryShowcase({ title, subtitle }: { title: string; subtitle: string }) {
  const categories = getCategories();
  return (
    <section aria-labelledby="categories-title" className="py-16 lg:py-20">
      <Container>
        <SectionHeader id="categories-title" title={title} subtitle={subtitle} />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-5">
          {categories.map((c, i) => (
            <li
              key={c.slug}
              className={i === categories.length - 1 ? "col-span-2 lg:col-span-1" : undefined}
            >
              <Reveal delay={i * 0.06} className="h-full">
                <CategoryCard
                  href={`/products/category/${c.slug}`}
                  name={c.name}
                  description={c.shortDescription}
                  images={[c.image, ...getTopProductsInCategory(c.slug, 2).map((p) => p.images[0])]}
                  offsetMs={i * 700}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
