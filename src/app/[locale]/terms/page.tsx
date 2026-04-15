import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/constants";

export default function TermsPage() {
  return (
    <>
      <section className="bg-brand-primary pb-10 pt-32">
        <Container>
          <h1 className="font-heading text-4xl font-bold text-white">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 font-body text-white/60">
            Last updated: March 2025
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Terms & Conditions", href: "/terms" }]} />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-3xl space-y-10">
          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              By accessing and using the website of {SITE_CONFIG.legalName}{" "}
              (&ldquo;the Company&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;),
              you agree to be bound by these Terms &amp; Conditions. If you do
              not agree, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              2. Services Provided
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We are a Destination Management Company (DMC) providing incoming
              travel services including private customized tours, group tours,
              MICE events, and related travel arrangements across Vietnam,
              Cambodia, and Laos. All services are subject to availability and
              confirmation.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              3. Booking &amp; Payment
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              A booking is confirmed only upon receipt of a 30% deposit and
              written confirmation from our team. The remaining balance is due 30
              days before departure. Accepted payment methods include bank
              transfer, credit card (Visa/Mastercard), and PayPal. All prices
              are quoted in USD unless stated otherwise.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              4. Pricing &amp; Accuracy
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We make every effort to ensure pricing accuracy. However, errors
              may occur. We reserve the right to correct any pricing errors
              before confirmation. Prices may be subject to change due to
              currency fluctuations, fuel surcharges, or government-imposed taxes
              until a booking is confirmed.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              5. Intellectual Property
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              All content on this website — including text, images, logos,
              itineraries, and design — is the property of{" "}
              {SITE_CONFIG.legalName} and is protected by copyright law.
              Reproduction, distribution, or use of any content without prior
              written consent is prohibited.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              6. Limitation of Liability
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              While we take every precaution to ensure the safety and quality of
              our tours, {SITE_CONFIG.legalName} shall not be held liable for
              any loss, damage, injury, or delay caused by circumstances beyond
              our control, including but not limited to natural disasters,
              political unrest, strikes, pandemics, or third-party supplier
              failures.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              7. Governing Law
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              These Terms &amp; Conditions are governed by the laws of the
              Socialist Republic of Vietnam. Any disputes shall be resolved
              through the competent courts in Hanoi, Vietnam.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              8. Contact
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              For any questions regarding these terms, please contact us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.phone}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
