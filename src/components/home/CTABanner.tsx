import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";

export function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-brand-primary py-20">
      {/* Decorative circles */}
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-secondary/30" />
      <div className="absolute -left-10 -bottom-10 h-60 w-60 rounded-full bg-brand-secondary/20" />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            Can&apos;t Find the Perfect Tour?
          </h2>
          <p className="mt-4 font-body text-lg text-white/70">
            Let us design a journey just for you. Tell us your dream
            destination, travel dates, and interests — our experts will craft
            the perfect itinerary.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/tailor-made"
              className="w-full rounded-lg bg-brand-amber px-8 py-4 font-ui text-base font-bold text-brand-navy transition-all hover:brightness-110 sm:w-auto"
            >
              Design Your Own Journey
            </Link>
            <Link
              href="/contact"
              className="w-full rounded-lg border-2 border-white/30 px-8 py-4 font-ui text-base font-medium text-white transition-all hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
