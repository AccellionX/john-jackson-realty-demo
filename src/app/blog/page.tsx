import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { FadeIn } from "@/components/ui/FadeIn";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Local market journal covering relocation, neighborhoods, buying, and selling across El Dorado Hills, Folsom, and Sacramento.",
};

export default function BlogPage() {
  return (
    <div className="bg-ivory pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Journal</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            Notes from the Sacramento foothills corridor.
          </h1>
        </FadeIn>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {blogPosts.map((post, index) => (
            <FadeIn key={post.slug} delay={0.05 * index}>
              <article className="group flex h-full flex-col border border-border bg-parchment">
                <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/10] overflow-hidden focus-ring">
                  <Image
                    src={post.coverImage}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    {post.category} · {post.readTime}
                  </p>
                  <h2 className="mt-3 font-display text-3xl text-charcoal">
                    <Link href={`/blog/${post.slug}`} className="focus-ring">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                  <p className="mt-6 text-xs text-muted">
                    {new Date(post.publishedAt).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <div className="mt-20 border border-border bg-charcoal p-8 text-ivory md:p-12">
          <h2 className="font-display text-3xl md:text-4xl">
            Market notes in your inbox
          </h2>
          <p className="mt-3 max-w-xl text-sm text-ivory/65">
            Demo newsletter capture for lead conversion testing. No emails are
            actually sent.
          </p>
          <div className="mt-6 max-w-xl">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </div>
  );
}
