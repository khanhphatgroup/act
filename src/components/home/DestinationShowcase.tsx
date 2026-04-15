import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Heading } from "@/components/ui/Heading";
import { Container } from "@/components/ui/Container";

const DESTINATION_DATA = [
  {
    slug: "vietnam",
    translationKey: "vietnam" as const,
    image: "https://images.unsplash.com/photo-1557750255-c76072572add?w=600&q=80",
    tours: 25,
  },
  {
    slug: "cambodia",
    translationKey: "cambodia" as const,
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=600&q=80",
    tours: 12,
  },
  {
    slug: "laos",
    translationKey: "laos" as const,
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80",
    tours: 8,
  },
  {
    slug: "vietnam-cambodia",
    translationKey: "vietnamCambodia" as const,
    image: "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=600&q=80",
    tours: 10,
  },
  {
    slug: "vietnam-laos",
    translationKey: "vietnamLaos" as const,
    image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=600&q=80",
    tours: 6,
  },
  {
    slug: "vietnam-cambodia-laos",
    translationKey: "indochina" as const,
    image: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=600&q=80",
    tours: 8,
  },
];

export function DestinationShowcase() {
  const t = useTranslations("destinations");

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <Heading as="h2">Explore Our Destinations</Heading>
          <p className="mt-4 font-body text-lg text-muted max-w-2xl mx-auto">
            From the limestone karsts of Ha Long Bay to the temples of Angkor
            Wat — discover Southeast Asia with local experts.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATION_DATA.map((dest) => (
            <Link
              key={dest.slug}
              href={`/tours/${dest.slug}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
            >
              <img
                src={dest.image}
                alt={t(dest.translationKey)}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-heading text-2xl font-bold text-white">
                  {t(dest.translationKey)}
                </h3>
                <p className="mt-1 font-ui text-sm text-white/70">
                  {dest.tours} tours
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
