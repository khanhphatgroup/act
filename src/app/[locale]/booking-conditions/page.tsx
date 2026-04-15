import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { SITE_CONFIG } from "@/lib/constants";

export default function BookingConditionsPage() {
  return (
    <>
      <section className="bg-brand-primary pb-10 pt-32">
        <Container>
          <h1 className="font-heading text-4xl font-bold text-white">
            Booking Conditions
          </h1>
          <p className="mt-3 font-body text-white/60">
            Last updated: March 2025
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Booking Conditions", href: "/booking-conditions" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-3xl space-y-10">
          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              1. How to Book
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              You may book a tour by submitting an inquiry through our website,
              emailing us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              , or contacting us by phone. Our travel expert will respond within
              24 hours with a detailed itinerary and quote tailored to your
              requirements.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              2. Deposit &amp; Confirmation
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              A deposit of <strong>30% of the total tour cost</strong> is
              required to confirm your booking. Upon receipt of the deposit, we
              will send you a written booking confirmation with your finalized
              itinerary and all relevant details.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              3. Balance Payment
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              The remaining <strong>70% balance</strong> is due no later than{" "}
              <strong>30 days before your departure date</strong>. For bookings
              made within 30 days of departure, full payment is required at the
              time of booking. Accepted methods: bank transfer, credit card
              (Visa/Mastercard), and PayPal.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              4. Changes to Your Booking
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We understand travel plans can change. Modifications requested more
              than 30 days before departure will be accommodated free of charge
              where possible. Changes within 30 days may incur additional fees
              depending on supplier policies. Significant changes (dates,
              destinations, group size) may require a revised quote.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              5. Special Requests
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We welcome special requests including dietary requirements,
              mobility accommodations, room preferences, and occasion
              celebrations. Please inform us at the time of booking. While we
              will make every effort to fulfill your requests, they cannot be
              guaranteed and are subject to availability.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              6. Travel Documents &amp; Insurance
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              It is your responsibility to ensure you have a valid passport (with
              at least 6 months validity), necessary visas, and any required
              vaccinations. We strongly recommend comprehensive travel insurance
              covering trip cancellation, medical emergencies, and personal
              belongings. Insurance is <strong>mandatory</strong> for all
              adventure and trekking tours.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              7. Pricing
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              All prices are quoted in US Dollars (USD) and include services as
              specified in your itinerary. Prices do not include international
              flights, travel insurance, visa fees, personal expenses, or tips
              unless explicitly stated.
            </p>
          </section>

          <div className="rounded-xl bg-brand-mint p-6">
            <p className="font-body text-sm text-muted">
              For cancellation terms, please see our{" "}
              <Link
                href="/cancellation-policy"
                className="font-semibold text-brand-primary hover:underline"
              >
                Cancellation &amp; Refund Policy
              </Link>
              . For questions about booking, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
