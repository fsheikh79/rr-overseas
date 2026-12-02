import { getBlogPostBySlug, getBlogPosts } from "@/lib/data";
import { OG_SIZE, ogCard } from "@/lib/og";

export const alt = "Blog article";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getBlogPostBySlug((await params).slug);
  if (!post) throw new Error("Unknown post");
  return ogCard({
    eyebrow: `Blog · ${post.readingMinutes} min read`,
    title: post.title,
    image: post.cover.src,
  });
}
