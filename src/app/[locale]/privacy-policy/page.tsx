import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/constants";

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-brand-primary pb-10 pt-32">
        <Container>
          <h1 className="font-heading text-4xl font-bold text-white">
            Privacy Policy
          </h1>
          <p className="mt-3 font-body text-white/60">
            Last updated: March 2025
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Privacy Policy", href: "/privacy-policy" }]} />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-3xl space-y-10">
          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              1. Information We Collect
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              When you use our website or services, we may collect: your name,
              email address, phone number, nationality, passport details (for
              booking purposes), travel preferences, and any information you
              voluntarily provide through our contact forms, inquiry forms, or
              booking requests.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              2. How We Use Your Information
            </h2>
            <ul className="mt-3 space-y-2">
              {[
                "Processing and managing your tour bookings",
                "Communicating with you about your travel arrangements",
                "Providing customer support before, during, and after your trip",
                "Sending relevant travel information and promotional offers (with your consent)",
                "Improving our website and services",
                "Complying with legal obligations",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 font-body text-sm text-muted">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              3. Cookies
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              Our website uses cookies to enhance your browsing experience,
              analyze site traffic, and personalize content. You can control
              cookie settings through your browser. Essential cookies are
              required for the website to function properly.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              4. Third-Party Sharing
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We share your personal data only when necessary to deliver our
              services — for example, with hotels, airlines, transport providers,
              and local guides involved in your tour. We do not sell your
              personal data to third parties. We may also share data when
              required by law or to protect our legal rights.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              5. Data Retention
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We retain your personal data for as long as necessary to fulfill
              the purposes for which it was collected, typically for the duration
              of your booking plus an additional period for legal and accounting
              requirements (up to 5 years).
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              6. Your Rights
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              You have the right to access, correct, or delete your personal
              data. You may also withdraw consent for marketing communications at
              any time. To exercise your rights, contact us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              . We will respond within 30 days.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              7. Data Security
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We implement appropriate technical and organizational measures to
              protect your personal data against unauthorized access, alteration,
              disclosure, or destruction. However, no method of transmission over
              the Internet is 100% secure.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              8. Contact
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              For privacy-related inquiries, contact our team at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <p className="mt-2 font-body text-sm text-muted">
              {SITE_CONFIG.legalName}
              <br />
              {SITE_CONFIG.offices[0].address}
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
