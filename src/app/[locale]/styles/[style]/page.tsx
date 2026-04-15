import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DestinationHero } from "@/components/destination/DestinationHero";
import { TourGrid } from "@/components/tour/TourGrid";
import { Link } from "@/i18n/navigation";
import { TOUR_STYLES, DESTINATIONS } from "@/lib/constants";
import { getSampleToursByStyle } from "@/lib/sample-data";

const STYLE_IMAGES: Record<string, string> = {
  "cultural-historical":
    "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=1600&q=80",
  adventure:
    "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1600&q=80",
  honeymoon:
    "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=1600&q=80",
  "mice-incentive":
    "https://images.unsplash.com/photo-1557750255-c76072572add?w=1600&q=80",
  golf: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&q=80",
};

const STYLE_DESCRIPTIONS: Record<string, string> = {
  "cultural-historical":
    "Immerse yourself in the rich heritage of Southeast Asia. Visit ancient temples, imperial citadels, and UNESCO World Heritage Sites with expert local guides.",
  adventure:
    "Trek through misty mountains, kayak emerald waters, and explore hidden caves. Our adventure tours take you off the beaten path across Vietnam, Cambodia, and Laos.",
  honeymoon:
    "Celebrate your love with romantic getaways featuring luxury resorts, private cruises, candlelit dinners, and breathtaking scenery across Indochina.",
  "mice-incentive":
    "Professional MICE and incentive travel solutions. We handle conferences, team-building events, and corporate retreats with seamless logistics across Southeast Asia.",
  golf: "Play world-class championship courses in Vietnam and beyond. Our golf tours combine top courses with cultural sightseeing for the ultimate sporting holiday.",
};

export function generateStaticParams() {
  return TOUR_STYLES.map((style) => ({
    style: style.slug,
  }));
}

type Props = {
  params: Promise<{ style: string }>;
};

export default async function StylePage({ params }: Props) {
  const { style } = await params;

  const styleInfo = TOUR_STYLES.find((s) => s.slug === style);
  if (!styleInfo) return null;

  const tours = getSampleToursByStyle(style);

  return (
    <>
      <DestinationHero
        title={`${styleInfo.label} Tours`}
        description={STYLE_DESCRIPTIONS[style]}
        tourCount={tours.length}
        image={STYLE_IMAGES[style]}
      />

      <Container as="section" className="py-8">
        <Breadcrumbs
          items={[
            { label: "Tour Styles", href: "/styles" },
            { label: styleInfo.label, href: `/styles/${style}` },
          ]}
        />

        {/* Destination Quick Nav */}
        <div className="mb-8">
          <h2 className="mb-3 font-ui text-sm font-semibold uppercase tracking-wider text-brand-primary">
            Browse by Destination
          </h2>
          <div className="flex flex-wrap gap-2">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                href={`/tours/${dest.slug}?style=${style}`}
                className="rounded-full border border-border bg-white px-4 py-2 font-ui text-sm font-medium text-foreground transition-all hover:border-brand-primary hover:bg-brand-mint hover:text-brand-primary"
              >
                {dest.label}
              </Link>
            ))}
          </div>
        </div>

        <TourGrid tours={tours} />

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8 text-center sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            Looking for a custom {styleInfo.label.toLowerCase()} tour?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-muted">
            We specialize in tailor-made tours. Tell us your preferences and our
            experts will design the perfect {styleInfo.label.toLowerCase()}{" "}
            itinerary for you.
          </p>
          <Link
            href="/tailor-made"
            className="mt-6 inline-block rounded-lg bg-brand-amber px-8 py-3 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
          >
            Help Me Plan My Trip
          </Link>
        </div>
      </Container>
    </>
  );
}
