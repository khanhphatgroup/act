import { TourCard } from "./TourCard";
import { Heading } from "@/components/ui/Heading";

type TourItem = {
  _id: string;
  slug: string;
  title: string;
  tourCode?: string;
  tripType?: string;
  duration: number;
  routeSummary?: string[];
  bestSelling?: boolean;
  destination?: { title: string; slug: string };
  styles?: { title: string; slug: string }[];
  image?: string;
};

type RelatedToursProps = {
  tours: TourItem[];
  currentSlug: string;
};

export function RelatedTours({ tours, currentSlug }: RelatedToursProps) {
  const related = tours
    .filter((t) => t.slug !== currentSlug)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-16">
      <Heading as="h2" className="mb-8">
        You May Also Like
      </Heading>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {related.map((tour) => (
          <TourCard
            key={tour._id}
            slug={tour.slug}
            destinationSlug={tour.destination?.slug || "vietnam"}
            title={tour.title}
            tourCode={tour.tourCode}
            tripType={tour.tripType}
            duration={tour.duration}
            routeSummary={tour.routeSummary}
            styleName={tour.styles?.[0]?.title}
            destinationName={tour.destination?.title}
            bestSelling={tour.bestSelling}
            image={tour.image}
          />
        ))}
      </div>
    </section>
  );
}
