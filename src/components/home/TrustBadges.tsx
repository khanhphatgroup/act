import { Container } from "@/components/ui/Container";
import { Star, Award, Shield, Globe, CheckCircle } from "lucide-react";

const BADGES = [
  {
    icon: Star,
    label: "TripAdvisor",
    detail: "Certificate of Excellence",
    color: "text-[#00AF87]",
    bg: "bg-[#00AF87]/10",
  },
  {
    icon: CheckCircle,
    label: "Google Reviews",
    detail: "5.0 ★ Rating",
    color: "text-[#4285F4]",
    bg: "bg-[#4285F4]/10",
  },
  {
    icon: Shield,
    label: "Licensed DMC",
    detail: "International Tour Operator",
    color: "text-brand-primary",
    bg: "bg-brand-mint",
  },
  {
    icon: Globe,
    label: "PATA Member",
    detail: "Pacific Asia Travel Association",
    color: "text-[#003B73]",
    bg: "bg-[#003B73]/10",
  },
  {
    icon: Award,
    label: "VITA Member",
    detail: "Vietnam Tourism Association",
    color: "text-brand-terracotta",
    bg: "bg-brand-terracotta/10",
  },
];

export function TrustBadges() {
  return (
    <section className="border-y border-border bg-white py-10">
      <Container>
        <p className="mb-6 text-center font-ui text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Trusted & Certified
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
          {BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.label}
                className="flex items-center gap-3"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${badge.bg}`}
                >
                  <Icon className={`h-5 w-5 ${badge.color}`} />
                </div>
                <div>
                  <p className="font-ui text-sm font-bold text-foreground">
                    {badge.label}
                  </p>
                  <p className="font-ui text-[11px] text-muted">
                    {badge.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
