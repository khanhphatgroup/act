import { Container } from "@/components/ui/Container";

const STATS = [
  { value: "Since 2009", label: "Industry Experience" },
  { value: "50+", label: "Tour Packages" },
  { value: "24/7", label: "On-Trip Support" },
  { value: "3", label: "Offices in Asia" },
];

export function StatsBar() {
  return (
    <section className="bg-brand-primary py-10">
      <Container>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-heading text-4xl font-bold text-brand-amber">
                {stat.value}
              </p>
              <p className="mt-1 font-ui text-sm text-white/70">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
