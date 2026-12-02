import { PropertyCard } from "@/components/properties/PropertyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import type { Property } from "@/lib/idx/types";
import { getIdxDisclaimer } from "@/lib/idx/client";

export function FeaturedProperties({ properties }: { properties: Property[] }) {
  return (
    <section className="editorial-grain px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <FadeIn>
            <SectionHeading
              eyebrow="Featured inventory"
              title="Homes selected for the Sacramento foothills lifestyle."
              description={getIdxDisclaimer()}
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <Button href="/properties" variant="secondary">
              View all properties
            </Button>
          </FadeIn>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((property, index) => (
            <FadeIn key={property.id} delay={0.08 * index}>
              <PropertyCard property={property} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
