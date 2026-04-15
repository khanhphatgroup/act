import { Link } from "@/i18n/navigation";
import { Heading } from "@/components/ui/Heading";
import { Container } from "@/components/ui/Container";
import { Landmark, Mountain, Heart, Briefcase, Flag } from "lucide-react";

const STYLES = [
  {
    slug: "cultural-historical",
    label: "Cultural & Historical",
    description: "Temples, heritage sites, and living traditions",
    icon: Landmark,
    color: "bg-brand-terracotta",
  },
  {
    slug: "adventure",
    label: "Adventure",
    description: "Trekking, kayaking, and off-the-beaten-path exploration",
    icon: Mountain,
    color: "bg-brand-primary",
  },
  {
    slug: "honeymoon",
    label: "Honeymoon",
    description: "Romantic escapes for couples and newlyweds",
    icon: Heart,
    color: "bg-rose-500",
  },
  {
    slug: "mice-incentive",
    label: "MICE & Incentive",
    description: "Meetings, conferences, and corporate events",
    icon: Briefcase,
    color: "bg-brand-navy",
  },
  {
    slug: "golf",
    label: "Golf",
    description: "World-class courses with stunning views",
    icon: Flag,
    color: "bg-emerald-600",
  },
];

export function StyleShowcase() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <Heading as="h2">Choose Your Travel Style</Heading>
          <p className="mt-4 font-body text-lg text-muted max-w-2xl mx-auto">
            Every traveler is different. Find the experience that matches your spirit.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {STYLES.map((style) => {
            const Icon = style.icon;
            return (
              <Link
                key={style.slug}
                href={`/styles/${style.slug}`}
                className="group flex flex-col items-center rounded-2xl border border-border p-6 text-center transition-all hover:border-brand-primary hover:shadow-lg"
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${style.color} text-white transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  {style.label}
                </h3>
                <p className="mt-2 font-body text-sm text-muted">
                  {style.description}
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
