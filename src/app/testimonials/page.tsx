import type { Metadata } from "next";
import { sampleTestimonials } from "@/data/testimonials";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Sample testimonial personas for the John Jackson Realty demo website. Not real client reviews.",
};

export default function TestimonialsPage() {
  return (
    <div className="editorial-grain pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            Testimonials
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            Sample voices for a premium client journey.
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            These are clearly labeled sample personas for demo presentation.
            They are not fabricated as real client testimonials. Replace with
            consented reviews at launch.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-6">
          {sampleTestimonials.map((item, index) => (
            <FadeIn key={item.id} delay={0.05 * index}>
              <blockquote className="border border-border bg-parchment p-8 md:p-12">
                <p className="font-display text-3xl leading-snug text-charcoal md:text-4xl">
                  “{item.quote}”
                </p>
                <footer className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-border pt-6">
                  <div>
                    <p className="text-ink">{item.persona}</p>
                    <p className="mt-1 text-sm text-muted">{item.context}</p>
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
                    Sample content · Not a real review
                  </p>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>

        <div className="mt-12">
          <Button href="/contact">Start a conversation</Button>
        </div>
      </div>
    </div>
  );
}
