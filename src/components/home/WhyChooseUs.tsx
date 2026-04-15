import { Heading } from "@/components/ui/Heading";
import { Container } from "@/components/ui/Container";
import { MapPinned, Palette, ShieldCheck, HeartHandshake } from "lucide-react";

const PILLARS = [
  {
    icon: MapPinned,
    title: "Local Expertise",
    description:
      "We live here. Our team of local experts knows every hidden corner, from the best pho stall in Hanoi to secret beaches in Phu Quoc.",
  },
  {
    icon: Palette,
    title: "Creative Itineraries",
    description:
      "No cookie-cutter trips. Every journey is crafted around your interests — whether that's cooking classes, trekking, or temple hopping.",
  },
  {
    icon: ShieldCheck,
    title: "Operational Trust",
    description:
      "Licensed DMC with 15+ years of experience. 24/7 on-ground support, transparent pricing, and SLA-backed reliability for partners.",
  },
  {
    icon: HeartHandshake,
    title: "Cultural Integrity",
    description:
      "We work with local communities, not around them. Every experience is ethically arranged, ensuring authentic encounters for you and fair value for locals.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-brand-sand">
      <Container>
        <div className="text-center mb-14">
          <Heading as="h2">Why Travel With Us</Heading>
          <p className="mt-4 font-body text-lg text-muted max-w-2xl mx-auto">
            Asia Creative Travel is not just a tour operator — we are your
            gateway to Southeast Asia&apos;s most authentic experiences.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary text-white">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
