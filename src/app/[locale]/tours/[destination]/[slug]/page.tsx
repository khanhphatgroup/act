import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { InquirySidebar } from "@/components/tour/InquirySidebar";
import { TourFAQ } from "@/components/tour/TourFAQ";
import { TripMap } from "@/components/tour/TripMap";
import { RelatedTours } from "@/components/tour/RelatedTours";
import {
  Clock,
  Users,
  MapPin,
  Award,
  Check,
  X,
  ChevronDown,
  Utensils,
  Hotel,
  Camera,
} from "lucide-react";
import { DESTINATIONS } from "@/lib/constants";
import { getSampleTourBySlug, SAMPLE_TOURS } from "@/lib/sample-data";

export function generateStaticParams() {
  return SAMPLE_TOURS.map((tour) => ({
    destination: tour.destination.slug,
    slug: tour.slug,
  }));
}

const TRIP_TYPE_LABELS: Record<string, string> = {
  private: "Private Tour",
  group: "Group Tour",
  "luxury-private": "Luxury Private Tour",
};

// Sample itinerary with photos for demo
const SAMPLE_ITINERARY = [
  {
    dayNumber: 1,
    title: "Arrival in Hanoi",
    description:
      "Welcome to Vietnam! Upon arrival at Noi Bai International Airport, our guide will greet you and transfer to your hotel in the charming Old Quarter. Settle in and take an evening stroll around Hoan Kiem Lake before enjoying a welcome dinner with traditional Vietnamese cuisine at a local restaurant.",
    meals: ["dinner"],
    accommodation: "Hotel in Hanoi Old Quarter",
    images: [
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=80",
    ],
  },
  {
    dayNumber: 2,
    title: "Hanoi City Discovery",
    description:
      "A full day exploring the charming capital. Start with Ho Chi Minh Mausoleum and the Presidential Palace, then visit the iconic Temple of Literature — Vietnam's oldest university. After a local lunch, discover the bustling Old Quarter by cyclo, explore Hoan Kiem Lake, and end the day with a traditional water puppet show.",
    meals: ["breakfast", "lunch"],
    accommodation: "Hotel in Hanoi Old Quarter",
    images: [
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&q=80",
    ],
  },
  {
    dayNumber: 3,
    title: "Hanoi — Ha Long Bay Cruise",
    description:
      "Depart Hanoi for Ha Long Bay, a UNESCO World Heritage Site. Board your cruise ship and begin sailing through thousands of limestone karsts rising from emerald waters. Enjoy kayaking through hidden caves, swim in secluded lagoons, and watch the spectacular sunset from the sundeck. Fresh seafood dinner on board.",
    meals: ["breakfast", "lunch", "dinner"],
    accommodation: "Overnight cruise on Ha Long Bay",
    images: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=80",
      "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=400&q=80",
    ],
  },
  {
    dayNumber: 4,
    title: "Ha Long Bay — Hue",
    description:
      "Wake early for a tai chi session on the sundeck as the sun rises over Ha Long Bay. After brunch, disembark and transfer to the airport for your flight to Hue — the former imperial capital. Upon arrival, visit the magnificent Imperial Citadel and stroll along the Perfume River at sunset.",
    meals: ["breakfast", "lunch"],
    accommodation: "Hotel in Hue",
    images: [],
  },
  {
    dayNumber: 5,
    title: "Hue — Hoi An via Hai Van Pass",
    description:
      "Drive the legendary Hai Van Pass — one of the most scenic coastal roads in the world. Stop at the charming fishing village of Lang Co, then continue to Hoi An. Explore the UNESCO Ancient Town on foot: Japanese Covered Bridge, Cantonese Assembly Hall, and the atmospheric lantern-lit streets. Enjoy a cooking class or tailor-made shopping.",
    meals: ["breakfast", "lunch"],
    accommodation: "Boutique hotel in Hoi An",
    images: [
      "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=400&q=80",
    ],
  },
];

type Props = {
  params: Promise<{ destination: string; slug: string }>;
};

export default async function TourDetailPage({ params }: Props) {
  const { destination, slug } = await params;

  const tour = getSampleTourBySlug(slug);
  const destInfo = DESTINATIONS.find((d) => d.slug === destination);

  if (!tour || !destInfo) return null;

  // Get related tours from same destination
  const relatedTours = SAMPLE_TOURS.filter(
    (t) => t.destination.slug === destination || t.styles[0]?.slug === tour.styles[0]?.slug
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.overview,
    touristType: tour.styles.map((s) => s.title),
    provider: {
      "@type": "TravelAgency",
      name: "Asia Creative Travel DMC",
      url: "https://asiacreativetravel.com",
    },
  };

  return (
    <>
      <JsonLd data={schemaData} />

      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-brand-primary">
        {tour.image && (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${tour.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          </>
        )}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-36 sm:px-6 lg:px-8">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            {tour.tourCode && (
              <span className="rounded bg-white/20 px-3 py-1 font-ui text-sm font-bold text-white backdrop-blur-sm">
                {tour.tourCode}
              </span>
            )}
            {tour.bestSelling && (
              <span className="flex items-center gap-1 rounded-full bg-brand-amber px-3 py-1 font-ui text-xs font-bold text-brand-navy">
                <Award className="h-3 w-3" />
                Best Selling
              </span>
            )}
            <span className="rounded-full bg-brand-primary/80 px-3 py-1 font-ui text-xs font-medium text-white backdrop-blur-sm">
              {tour.styles[0]?.title}
            </span>
          </div>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            {tour.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-5 text-white/80">
            <span className="flex items-center gap-1.5 font-ui text-sm">
              <Clock className="h-4 w-4" />
              {tour.duration} Days
            </span>
            <span className="flex items-center gap-1.5 font-ui text-sm">
              <Users className="h-4 w-4" />
              {TRIP_TYPE_LABELS[tour.tripType]}
            </span>
            <span className="flex items-center gap-1.5 font-ui text-sm">
              <MapPin className="h-4 w-4" />
              {tour.destination.title}
            </span>
          </div>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Tours", href: "/tours" },
            { label: destInfo.label, href: `/tours/${destination}` },
            { label: tour.title, href: `/tours/${destination}/${slug}` },
          ]}
        />
      </Container>

      {/* Main Content: Two Column Layout */}
      <Container className="pb-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left Column — Main Content */}
          <div className="lg:col-span-2">
            {/* Route Summary + Trip Map */}
            {tour.routeSummary && (
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-brand-mint p-5">
                <div>
                  <h3 className="mb-2 font-ui text-xs font-semibold uppercase tracking-wider text-brand-primary">
                    Route
                  </h3>
                  <p className="font-body text-sm font-medium text-foreground">
                    {tour.routeSummary.join(" → ")}
                  </p>
                </div>
                <TripMap
                  tourTitle={tour.title}
                  routeSummary={tour.routeSummary}
                />
              </div>
            )}

            {/* Overview */}
            <div className="mb-10">
              <h2 className="font-heading text-2xl font-bold text-brand-primary">
                Tour Overview
              </h2>
              <p className="mt-4 font-body text-body leading-relaxed text-muted">
                {tour.overview}
              </p>
            </div>

            {/* Tour Highlights */}
            <div className="mb-10 rounded-xl border border-brand-amber/30 bg-brand-sand/50 p-6">
              <h2 className="mb-4 font-heading text-xl font-bold text-brand-navy">
                Tour Highlights
              </h2>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  "Cruise through the stunning limestone karsts of Ha Long Bay",
                  "Explore Hanoi's vibrant Old Quarter and street food scene",
                  "Drive the legendary Hai Van Pass with panoramic ocean views",
                  "Wander through the lantern-lit ancient town of Hoi An",
                  "Visit the magnificent Imperial Citadel of Hue",
                  "Experience authentic Vietnamese cooking class",
                ].map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 font-body text-sm text-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="mb-10">
              <h2 className="mb-6 font-heading text-2xl font-bold text-brand-primary">
                Day-by-Day Itinerary
              </h2>
              <div className="space-y-0">
                {SAMPLE_ITINERARY.map((day) => (
                  <details
                    key={day.dayNumber}
                    className="group border-l-2 border-brand-primary/20 pb-6 pl-6"
                    open={day.dayNumber <= 2}
                  >
                    <summary className="relative cursor-pointer list-none">
                      {/* Timeline dot */}
                      <div className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-2 border-brand-primary bg-white group-open:bg-brand-primary" />
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-ui text-xs font-semibold uppercase text-brand-amber">
                            Day {day.dayNumber}
                          </span>
                          <h3 className="font-heading text-lg font-semibold text-foreground">
                            {day.title}
                          </h3>
                        </div>
                        <ChevronDown className="h-5 w-5 text-muted transition-transform group-open:rotate-180" />
                      </div>
                    </summary>
                    <div className="mt-3">
                      <p className="font-body text-sm leading-relaxed text-muted">
                        {day.description}
                      </p>

                      {/* Day Photos */}
                      {day.images && day.images.length > 0 && (
                        <div className="mt-3 flex gap-2 overflow-x-auto">
                          {day.images.map((img, i) => (
                            <div
                              key={i}
                              className="relative h-24 w-36 shrink-0 overflow-hidden rounded-lg"
                            >
                              <img
                                src={img}
                                alt={`Day ${day.dayNumber} photo ${i + 1}`}
                                className="h-full w-full object-cover"
                                loading="lazy"
                              />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity hover:opacity-100">
                                <Camera className="h-5 w-5 text-white drop-shadow-lg" />
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Day Info Bar */}
                      <div className="mt-3 flex flex-wrap gap-4 rounded-lg bg-gray-50 px-3 py-2">
                        {day.meals.length > 0 && (
                          <span className="flex items-center gap-1 font-ui text-xs text-muted">
                            <Utensils className="h-3 w-3 text-brand-amber" />
                            {day.meals
                              .map(
                                (m) =>
                                  m.charAt(0).toUpperCase() + m.slice(1)
                              )
                              .join(", ")}
                          </span>
                        )}
                        {day.accommodation && (
                          <span className="flex items-center gap-1 font-ui text-xs text-muted">
                            <Hotel className="h-3 w-3 text-brand-primary" />
                            {day.accommodation}
                          </span>
                        )}
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Inclusions / Exclusions */}
            <div className="mb-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl bg-green-50 p-6">
                <h3 className="mb-4 font-ui text-sm font-semibold uppercase tracking-wider text-green-700">
                  Inclusions
                </h3>
                <ul className="space-y-2">
                  {[
                    "Airport transfers",
                    "Accommodation with daily breakfast",
                    "Professional English-speaking guide",
                    "Private air-conditioned vehicle",
                    "Meals as specified in itinerary",
                    "All entrance fees & permits",
                    "Ha Long Bay cruise (2 days/1 night)",
                    "Domestic flight Hanoi — Hue",
                    "Cooking class in Hoi An",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-sm text-foreground"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-red-50 p-6">
                <h3 className="mb-4 font-ui text-sm font-semibold uppercase tracking-wider text-red-700">
                  Exclusions
                </h3>
                <ul className="space-y-2">
                  {[
                    "International flights",
                    "Travel insurance",
                    "Visa fees",
                    "Personal expenses",
                    "Tips & gratuities",
                    "Beverages during meals",
                    "Other services not mentioned",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-sm text-foreground"
                    >
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="mb-10">
              <TourFAQ faqs={[]} />
            </div>

            {/* Related Tours */}
            <RelatedTours tours={relatedTours} currentSlug={slug} />
          </div>

          {/* Right Column — Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <InquirySidebar
                tourTitle={tour.title}
                tourCode={tour.tourCode}
                pricingIdea={`$${Math.round(tour.duration * 120).toLocaleString()}`}
              />

              {/* Tailor-Made CTA */}
              <div className="mt-6 rounded-2xl bg-brand-primary p-6 text-center">
                <p className="font-heading text-lg font-bold text-white">
                  Want to customize this tour?
                </p>
                <p className="mt-2 font-body text-xs text-white/60">
                  We can modify any itinerary to match your preferences.
                </p>
                <Link
                  href="/tailor-made"
                  className="mt-4 inline-block w-full rounded-lg border-2 border-brand-amber bg-transparent py-3 font-ui text-sm font-bold text-brand-amber transition-all hover:bg-brand-amber hover:text-brand-navy"
                >
                  Tailor This Tour
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
