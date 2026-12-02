import type { Metadata } from "next";
import { BlogCard } from "@/components/blog/BlogCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getBlogPosts } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Beauty guides, ingredient explainers and export insights from the RR Overseas team.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getBlogPosts();
  return (
    <>
      <PageHeader
        title="Our Blog"
        tagline="Guides, tips and export insights"
        breadcrumbs={[{ label: "Blog" }]}
      />
      <section className="py-12 sm:py-16">
        <Container>
          <h2 className="sr-only">Latest articles</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id}>
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
