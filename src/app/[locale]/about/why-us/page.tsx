import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import {
  Clock,
  HeadphonesIcon,
  Shield,
  DollarSign,
  Map,
  Star,
  Sparkles,
  Phone,
} from "lucide-react";

const REASONS = [
  {
    icon: Shield,
    title: "Trust & Financial Security",
    description:
      "We are available 24/7 before, during, and after your trip. 'We get it right or we make it right' — backed by years in the business with full financial security. Your booking is always protected.",
  },
  {
    icon: Map,
    title: "Vietnam's Travel Specialists",
    description:
      "With years of industry experience, our team are experts on every destination we offer. All specialists have traveled extensively or lived in the regions they recommend — the same specialist handles your trip from start to finish.",
  },
  {
    icon: DollarSign,
    title: "Best Value, No Hidden Costs",
    description:
      "As a direct DMC, we offer exclusive deals and vacation packages with no extra or hidden costs. Our Best Price Guarantee means you always get maximum value for your investment.",
  },
  {
    icon: Sparkles,
    title: "100% Tailor-Made",
    description:
      "Your entire holiday is designed around your requirements — your interests, your pace, your preferred accommodation style. No cookie-cutter tours, just personalized itineraries crafted exclusively for you.",
  },
  {
    icon: Clock,
    title: "Fast & Responsive",
    description:
      "We acknowledge every inquiry within 12 hours and provide a complete itinerary quote within 24 hours. When you reach out, a real expert responds — not an automated system.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Personal On-Ground Support",
    description:
      "From the moment you arrive, a dedicated staff member accompanies your journey. We pay attention to mobility issues, dietary restrictions, and personal preferences — with a 24-hour dedicated hotline in every country.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Excellent service and attention to detail throughout our entire Vietnam journey.",
    name: "Karen Bullen",
    title: "Debt Risk Management Controller, DFDS",
  },
  {
    quote:
      "Professional, creative, and incredibly responsive. ACT exceeded every expectation.",
    name: "Jeffrey Golly",
    title: "Corporate Credit Manager, ACCO Brands",
  },
  {
    quote:
      "The local knowledge and personal touches made all the difference. We felt like VIP guests everywhere we went.",
    name: "Teddy Palm",
    title: "Traveler, U.S.A.",
  },
];

export default function WhyUsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[35vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Your Travel Partner
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Why Booking With Us
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Trust, knowledge, value, and personal care — six reasons travelers
            and partners choose Asia Creative Travel.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Our Story", href: "/about" },
            { label: "Why Booking With Us", href: "/about/why-us" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        {/* Reasons Grid */}
        <div className="grid gap-8 sm:grid-cols-2">
          {REASONS.map((reason, i) => (
            <div key={reason.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-mint">
                <span className="font-ui text-sm font-bold text-brand-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <reason.icon className="h-5 w-5 text-brand-amber" />
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {reason.title}
                  </h3>
                </div>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact Box */}
        <div className="mt-16 rounded-2xl border-2 border-brand-amber/30 bg-brand-mint p-8 text-center">
          <Phone className="mx-auto h-8 w-8 text-brand-primary" />
          <h3 className="mt-3 font-heading text-xl font-bold text-brand-primary">
            Ready to Talk?
          </h3>
          <p className="mt-2 font-body text-sm text-muted">
            Call our hotline or send a WhatsApp message — we respond fast.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+842473039886"
              className="rounded-lg bg-brand-primary px-6 py-3 font-ui text-sm font-bold text-white hover:brightness-110"
            >
              +(84) 24 7303 9886
            </a>
            <a
              href="https://wa.me/84916060756"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border-2 border-brand-primary px-6 py-3 font-ui text-sm font-bold text-brand-primary hover:bg-brand-primary hover:text-white"
            >
              WhatsApp: +(84) 916 060 756
            </a>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <h2 className="text-center font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            What Our Clients Say
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-border bg-white p-6"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-brand-amber text-brand-amber"
                    />
                  ))}
                </div>
                <p className="mt-4 font-body text-sm italic leading-relaxed text-muted">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="font-ui text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="font-ui text-xs text-muted">{t.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-brand-primary p-8 text-center sm:p-12">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Ready to Experience the Difference?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-white/60">
            Start planning your dream trip with our local experts or become a
            B2B partner today.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/tailor-made"
              className="rounded-lg bg-brand-amber px-6 py-3 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
            >
              Plan My Trip
            </Link>
            <Link
              href="/b2b"
              className="rounded-lg border-2 border-brand-amber px-6 py-3 font-ui text-sm font-bold text-brand-amber hover:bg-brand-amber hover:text-brand-navy"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
