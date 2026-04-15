import { TourCard } from "./TourCard";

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
  heroImages?: { asset: { _ref: string }; alt?: string }[];
  image?: string;
};

type TourGridProps = {
  tours: TourItem[];
  destinationSlug?: string;
};

export function TourGrid({ tours, destinationSlug }: TourGridProps) {
  if (tours.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="font-heading text-2xl text-muted">No tours found</p>
        <p className="mt-2 font-body text-sm text-muted">
          Try adjusting your filters or contact us for a custom itinerary.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {tours.map((tour) => (
        <TourCard
          key={tour._id}
          slug={tour.slug}
          destinationSlug={destinationSlug || tour.destination?.slug || "vietnam"}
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
  );
}
