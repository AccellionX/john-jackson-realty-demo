import type { Metadata } from "next";
import { showcaseVideos } from "@/data/videos";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Video Showcase",
  description:
    "YouTube video showcase for John Jackson Realty. Demo embeds—replace with brokerage channel content for launch.",
};

export default function VideosPage() {
  return (
    <div className="bg-ivory pt-28">
      <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <FadeIn>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">
            YouTube showcase
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl text-charcoal md:text-6xl">
            Market stories, neighborhood texture, seller craft.
          </h1>
          <p className="mt-5 max-w-2xl text-muted">
            Placeholder embeds for demonstration. Swap these IDs for John
            Jackson Realty channel videos before launch.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {showcaseVideos.map((video, index) => (
            <FadeIn key={video.id} delay={0.05 * index}>
              <article className="border border-border bg-parchment">
                <div className="aspect-video overflow-hidden bg-charcoal">
                  <iframe
                    title={video.title}
                    src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                    className="h-full w-full"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    {video.category} · Demo embed
                  </p>
                  <h2 className="mt-3 font-display text-3xl text-charcoal">
                    {video.title}
                  </h2>
                  <p className="mt-3 text-sm text-muted">{video.description}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
