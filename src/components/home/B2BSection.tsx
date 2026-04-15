import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Clock, DollarSign, Users, Shield } from "lucide-react";

const BENEFITS = [
  {
    icon: DollarSign,
    title: "Competitive Net Rates",
    description: "Industry-leading rates with up to 20% commission for partners.",
  },
  {
    icon: Clock,
    title: "Fast Quotes",
    description: "Custom itinerary quotes delivered within 24 hours.",
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    description: "Your own point of contact for all bookings and inquiries.",
  },
  {
    icon: Shield,
    title: "100% Reliability",
    description: "SLA-backed operations with 24/7 on-ground support.",
  },
];

export function B2BSection() {
  const t = useTranslations("common");

  return (
    <section className="bg-brand-navy py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="font-ui text-sm font-semibold uppercase tracking-[0.2em] text-brand-amber">
              B2B Partner Hub
            </p>
            <h2 className="mt-3 font-heading text-4xl font-bold text-white">
              Your Most Reliable DMC Partner in Indochina
            </h2>
            <p className="mt-4 font-body text-lg text-white/60">
              Net rates. Fast quotes. 100% operational reliability. Trusted by
              travel agents across Asia, Europe, and beyond.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/b2b/register"
                className="rounded-lg bg-brand-amber px-6 py-3 text-center font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110"
              >
                {t("applyPartnership")}
              </Link>
              <Link
                href="/b2b"
                className="rounded-lg border-2 border-brand-amber/30 px-6 py-3 text-center font-ui text-sm font-medium text-brand-amber transition-all hover:border-brand-amber"
              >
                {t("requestRates")}
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-white/10 bg-white/5 p-5"
                >
                  <Icon className="h-8 w-8 text-brand-amber" />
                  <h3 className="mt-3 font-ui text-sm font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 font-body text-xs leading-relaxed text-white/50">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
