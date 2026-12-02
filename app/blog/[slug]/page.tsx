import { Clock, Tag, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/blog/BlogCard";
import { CtaBand } from "@/components/content/CtaBand";
import { ShareButton } from "@/components/product/ShareButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { siteConfig } from "@/config/site";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: `/blog/${post.slug}/opengraph-image`,
    type: "article",
    openGraph: {
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
    },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug((await params).slug);
  if (!post) notFound();
  const more = getBlogPosts()
    .filter((p) => p.id !== post.id)
    .slice(0, 3);
  const url = new URL(`/blog/${post.slug}`, siteConfig.url).toString();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: new URL(post.cover.src, siteConfig.url).toString(),
          datePublished: post.publishedAt,
          author: { "@type": "Organization", name: post.author },
          publisher: { "@type": "Organization", name: siteConfig.name },
          mainEntityOfPage: url,
          keywords: post.tags.join(", "),
        }}
      />
      <article>
        <header className="bg-hero pt-8 pb-10 sm:pb-14">
          <Container className="max-w-3xl text-center">
            <Breadcrumbs
              items={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
              className="[&>ol]:justify-center"
            />
            <h1 className="mt-5 text-3xl leading-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
            <p className="mt-3 font-tagline text-xl text-muted italic">{post.excerpt}</p>
            <p className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <UserRound aria-hidden className="h-4 w-4 text-gold-ink" /> {post.author}
              </span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden className="h-4 w-4 text-gold-ink" /> {post.readingMinutes} min
                read
              </span>
            </p>
          </Container>
        </header>

        <Container className="max-w-3xl">
          <div className="relative -mt-2 aspect-[16/10] overflow-hidden rounded-card shadow-soft sm:-mt-4">
            <Image
              src={post.cover.src}
              alt={post.cover.alt}
              fill
              priority
              sizes="(min-width: 768px) 720px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="py-10 text-[1.05rem] leading-relaxed text-ink/90">
            {post.content.map((block) =>
              block.startsWith("## ") ? (
                <h2 key={block} className="mt-8 mb-3 text-2xl">
                  {block.slice(3)}
                </h2>
              ) : (
                <p key={block.slice(0, 40)} className="mb-4">
                  {block}
                </p>
              ),
            )}
          </div>
          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/30 py-6">
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {post.tags.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center gap-1 rounded-full bg-pale px-3 py-1 text-xs text-forest"
                >
                  <Tag aria-hidden className="h-3 w-3" /> {t}
                </li>
              ))}
            </ul>
            <span className="flex items-center gap-2 text-sm text-muted">
              Share <ShareButton title={post.title} path={`/blog/${post.slug}`} />
            </span>
          </footer>
        </Container>
      </article>

      {more.length > 0 && (
        <section aria-labelledby="more-title" className="bg-pale/60 py-14">
          <Container>
            <SectionTitle id="more-title" title="More from the Blog" />
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <li key={p.id}>
                  <BlogCard post={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <CtaBand
        title="Questions about sourcing from India?"
        body="Our export desk is happy to help with products, documents and shipping."
      />
    </>
  );
}
