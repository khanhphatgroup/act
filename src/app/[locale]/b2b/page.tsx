import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import {
  Handshake,
  Clock,
  DollarSign,
  Users,
  HeadphonesIcon,
  Globe,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";

const BENEFITS = [
  {
    icon: DollarSign,
    title: "Competitive Net Rates",
    description:
      "Direct DMC pricing with no middlemen. Attractive commission structures and seasonal promotions exclusively for partners.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description:
      "We acknowledge every inquiry within 12 hours and deliver a complete itinerary quote within 24 hours — guaranteed.",
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    description:
      "Each partner is assigned a personal account manager who understands your market and handles your bookings end-to-end.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 On-Ground Support",
    description:
      "Your clients receive a dedicated local support team with a 24-hour hotline in every country we operate in.",
  },
  {
    icon: Globe,
    title: "Multi-Destination Expertise",
    description:
      "Seamless operations across Vietnam, Cambodia, and Laos. One DMC partner for the entire Indochina region.",
  },
  {
    icon: Handshake,
    title: "Flexible & Reliable",
    description:
      "100% tailor-made itineraries, last-minute changes handled with grace, and a track record of operational excellence since 2009.",
  },
];

const STEPS = [
  {
    step: "01",
    title: "Register",
    description: "Fill out our B2B partnership form with your company details.",
  },
  {
    step: "02",
    title: "Get Approved",
    description:
      "Our B2B team reviews your application and responds within 48 hours.",
  },
  {
    step: "03",
    title: "Receive Rates",
    description:
      "Access exclusive net rates, product catalogs, and marketing materials.",
  },
  {
    step: "04",
    title: "Start Selling",
    description:
      "Send bookings directly to your account manager. We handle all ground operations.",
  },
];

export default function B2BPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-brand-navy">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1557750255-c76072572add?w=1600&q=80)",
          }}
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-36 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            B2B Partnership Program
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
            Your Trusted Indochina<br />DMC Partner
          </h1>
          <p className="mt-5 max-w-2xl font-body text-lg text-white/70">
            Join 100+ travel agents and operators worldwide who trust Asia
            Creative Travel for reliable, creative ground handling across
            Vietnam, Cambodia, and Laos.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/b2b/register"
              className="rounded-lg bg-brand-amber px-8 py-4 font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110"
            >
              Apply for Partnership
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=B2B Partnership Inquiry`}
              className="rounded-lg border-2 border-white/30 px-8 py-4 font-ui text-sm font-medium text-white transition-all hover:border-white hover:bg-white/10"
            >
              Contact B2B Team
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <Container as="section" className="py-20">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold text-brand-primary">
            Why Partner With Us
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-body text-muted">
            We are more than a supplier — we are an extension of your team on
            the ground. Here&apos;s what makes us different.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title} className="rounded-xl border border-border bg-white p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-mint">
                <b.icon className="h-6 w-6 text-brand-primary" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                {b.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* How It Works */}
      <section className="bg-brand-mint py-20">
        <Container>
          <h2 className="text-center font-heading text-3xl font-bold text-brand-primary">
            How It Works
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <div key={s.step} className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary font-heading text-xl font-bold text-white">
                  {s.step}
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 font-body text-sm text-muted">
                  {s.description}
                </p>
                {i < STEPS.length - 1 && (
                  <ChevronRight className="absolute right-0 top-6 hidden h-6 w-6 text-brand-primary/30 lg:block" style={{ right: "-1rem" }} />
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-brand-navy py-20">
        <Container>
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-white">
              Ready to Grow Together?
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-body text-white/60">
              Register today and start offering your clients the best of
              Indochina with a DMC partner you can count on.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/b2b/register"
                className="rounded-lg bg-brand-amber px-8 py-4 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
              >
                Register as Partner
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/60">
              <span className="flex items-center gap-2 font-ui text-sm">
                <Mail className="h-4 w-4 text-brand-amber" />
                {SITE_CONFIG.email}
              </span>
              <span className="flex items-center gap-2 font-ui text-sm">
                <Phone className="h-4 w-4 text-brand-amber" />
                {SITE_CONFIG.phone}
              </span>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
