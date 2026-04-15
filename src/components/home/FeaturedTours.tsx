import { Link } from "@/i18n/navigation";
import { Heading } from "@/components/ui/Heading";
import { Container } from "@/components/ui/Container";
import { TourCard } from "@/components/tour/TourCard";
import { getSampleFeaturedTours } from "@/lib/sample-data";

export function FeaturedTours() {
  const tours = getSampleFeaturedTours().slice(0, 4);

  return (
    <section className="py-20 bg-brand-mint">
      <Container>
        <div className="text-center mb-12">
          <Heading as="h2">Featured Tours</Heading>
          <p className="mt-4 font-body text-lg text-muted max-w-2xl mx-auto">
            Our most popular itineraries, handpicked by our travel experts.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((tour) => (
            <TourCard
              key={tour._id}
              slug={tour.slug}
              destinationSlug={tour.destination.slug}
              title={tour.title}
              tourCode={tour.tourCode}
              tripType={tour.tripType}
              duration={tour.duration}
              routeSummary={tour.routeSummary}
              styleName={tour.styles[0]?.title}
              destinationName={tour.destination.title}
              image={tour.image}
              bestSelling={tour.bestSelling}
            />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-primary px-6 py-3 font-ui text-sm font-semibold text-brand-primary transition-all hover:bg-brand-primary hover:text-white"
          >
            View All Tours →
          </Link>
        </div>
      </Container>
    </section>
  );
}
