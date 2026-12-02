import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { communities } from "@/data/communities";
import { formatCurrency } from "@/lib/utils";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Communities",
  description:
    "Neighborhood guides for El Dorado Hills, Folsom, and greater Sacramento from John Jackson Realty.",
};

export default function CommunitiesPage() {
  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Communities
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            Know the place before you choose the address.
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            Editorial guides for the three markets at the center of John Jackson
            Realty—written for buyers, sellers, and relocating families.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-10">
          {communities.map((community, index) => (
            <FadeIn key={community.slug} delay={0.06 * index}>
              <Link
                href={`/communities/${community.slug}`}
                className="group grid overflow-hidden border border-border bg-parchment focus-ring lg:grid-cols-[1.1fr_1fr]"
              >
                <div className="relative min-h-[280px]">
                  <Image
                    src={community.heroImage}
                    alt={`${community.name} — demo lifestyle imagery`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                    Demo median {formatCurrency(community.medianDemoPrice)}
                  </p>
                  <h2 className="mt-3 font-display text-4xl text-charcoal">
                    {community.name}
                  </h2>
                  <p className="mt-4 text-muted">{community.summary}</p>
                  <span className="mt-8 text-[11px] uppercase tracking-[0.22em] text-gold-deep">
                    Explore guide →
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
