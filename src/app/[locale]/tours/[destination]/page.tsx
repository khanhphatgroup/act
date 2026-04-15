import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { DestinationHero } from "@/components/destination/DestinationHero";
import { TourGrid } from "@/components/tour/TourGrid";
import { TourFilters } from "@/components/tour/TourFilters";
import { TourFAQ } from "@/components/tour/TourFAQ";
import { TrustBadges } from "@/components/home/TrustBadges";
import { Link } from "@/i18n/navigation";
import { DESTINATIONS } from "@/lib/constants";
import { getSampleToursByDestination } from "@/lib/sample-data";

// Placeholder images per destination
const DEST_IMAGES: Record<string, string> = {
  vietnam:
    "https://images.unsplash.com/photo-1528127269322-539801943592?w=1600&q=80",
  cambodia:
    "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=1600&q=80",
  laos: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=1600&q=80",
  "vietnam-cambodia":
    "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=1600&q=80",
  "vietnam-laos":
    "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1600&q=80",
  "vietnam-cambodia-laos":
    "https://images.unsplash.com/photo-1557750255-c76072572add?w=1600&q=80",
};

const DEST_DESCRIPTIONS: Record<string, string> = {
  vietnam:
    "From the limestone karsts of Ha Long Bay to the lantern-lit streets of Hoi An — discover Vietnam with local experts who call this home.",
  cambodia:
    "Explore the magnificent temples of Angkor, vibrant Phnom Penh, and the untouched beauty of the Cambodian countryside.",
  laos: "Experience the serene beauty of Laos — from the UNESCO city of Luang Prabang to the stunning Kuang Si waterfalls.",
  "vietnam-cambodia":
    "Combine the best of Vietnam and Cambodia in one seamless journey across two fascinating countries.",
  "vietnam-laos":
    "Journey through the mountains and rivers connecting Vietnam and Laos — two countries, one unforgettable adventure.",
  "vietnam-cambodia-laos":
    "The ultimate Indochina experience — explore all three nations of Vietnam, Cambodia, and Laos in a grand tour.",
};

export function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({
    destination: dest.slug,
  }));
}

type Props = {
  params: Promise<{ destination: string }>;
};

export default async function DestinationPage({ params }: Props) {
  const { destination } = await params;

  const destInfo = DESTINATIONS.find((d) => d.slug === destination);
  if (!destInfo) return null;

  const tours = getSampleToursByDestination(destination);

  return (
    <>
      <DestinationHero
        title={`${destInfo.label} Tours`}
        description={DEST_DESCRIPTIONS[destination]}
        tourCount={tours.length}
        image={DEST_IMAGES[destination]}
      />

      <Container as="section" className="py-8">
        <Breadcrumbs
          items={[
            { label: "Tours", href: "/tours" },
            { label: destInfo.label, href: `/tours/${destination}` },
          ]}
        />

        <TourFilters />
        <TourGrid tours={tours} destinationSlug={destination} />

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8 text-center sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            Can&apos;t find what you&apos;re looking for?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-muted">
            We specialize in tailor-made tours. Tell us your dream itinerary and
            our experts will design it for you.
          </p>
          <Link
            href="/tailor-made"
            className="mt-6 inline-block rounded-lg bg-brand-amber px-8 py-3 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
          >
            Help Me Plan My Trip
          </Link>
        </div>

        {/* Destination FAQ — boosts SEO */}
        <div className="mt-16">
          <TourFAQ faqs={[]} />
        </div>
      </Container>

      {/* Trust Badges */}
      <TrustBadges />
    </>
  );
}
