import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts, getPost } from "@/data/blog";
import { FadeIn } from "@/components/ui/FadeIn";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="bg-ivory pt-28">
      <div className="mx-auto max-w-3xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            {post.category} · {post.readTime}
          </p>
          <h1 className="mt-4 font-display text-4xl text-charcoal md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 text-muted">{post.excerpt}</p>
          <p className="mt-4 text-sm text-muted">
            {new Date(post.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </FadeIn>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden">
          <Image
            src={post.coverImage}
            alt=""
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-6 text-base leading-relaxed text-ink md:text-lg">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <Link
            href="/blog"
            className="text-[11px] uppercase tracking-[0.22em] text-gold-deep focus-ring"
          >
            ← Back to journal
          </Link>
        </div>
      </div>
    </article>
  );
}
