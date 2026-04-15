import { Container } from "@/components/ui/Container";
import { DestinationHero } from "@/components/destination/DestinationHero";
import { TourGrid } from "@/components/tour/TourGrid";
import { TourFilters } from "@/components/tour/TourFilters";
import { TourFAQ } from "@/components/tour/TourFAQ";
import { TrustBadges } from "@/components/home/TrustBadges";
import { Link } from "@/i18n/navigation";
import { DESTINATIONS } from "@/lib/constants";
import { SAMPLE_TOURS } from "@/lib/sample-data";

export default function AllToursPage() {
  return (
    <>
      <DestinationHero
        title="All Tours"
        description="Explore our curated collection of private tours across Vietnam, Cambodia, and Laos. Every journey is crafted by local experts and 100% customizable."
        tourCount={SAMPLE_TOURS.length}
      />

      <Container as="section" className="py-12">
        {/* Destination Quick Nav */}
        <div className="mb-8">
          <p className="mb-3 font-ui text-xs font-semibold uppercase tracking-wider text-brand-primary">
            Browse by Destination
          </p>
          <div className="flex flex-wrap gap-3">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                href={`/tours/${dest.slug}`}
                className="rounded-full border border-border bg-white px-4 py-2 font-ui text-sm font-medium text-foreground transition-all hover:border-brand-primary hover:bg-brand-mint hover:text-brand-primary"
              >
                {dest.label}
              </Link>
            ))}
          </div>
        </div>

        <TourFilters />
        <TourGrid tours={SAMPLE_TOURS} />

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8 text-center sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            Can&apos;t find what you&apos;re looking for?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-muted">
            We specialize in tailor-made tours. Tell us your dream itinerary and
            our experts will design it for you — completely free, no obligation.
          </p>
          <Link
            href="/tailor-made"
            className="mt-6 inline-block rounded-lg bg-brand-amber px-8 py-3 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
          >
            Help Me Plan My Trip
          </Link>
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <TourFAQ faqs={[]} />
        </div>
      </Container>

      {/* Trust Badges */}
      <TrustBadges />
    </>
  );
}
