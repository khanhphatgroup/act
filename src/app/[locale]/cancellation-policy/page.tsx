import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/constants";

const CANCELLATION_TABLE = [
  { period: "60+ days before departure", refund: "Full refund minus $50 USD admin fee" },
  { period: "30–59 days before departure", refund: "50% refund of total cost" },
  { period: "15–29 days before departure", refund: "25% refund of total cost" },
  { period: "Less than 15 days before departure", refund: "No refund" },
  { period: "No-show on departure day", refund: "No refund" },
];

export default function CancellationPolicyPage() {
  return (
    <>
      <section className="bg-brand-primary pb-10 pt-32">
        <Container>
          <h1 className="font-heading text-4xl font-bold text-white">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="mt-3 font-body text-white/60">
            Last updated: March 2025
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Cancellation Policy", href: "/cancellation-policy" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-3xl space-y-10">
          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              1. Cancellation by the Traveler
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We understand that plans can change. Our cancellation policy is
              designed to be fair while covering operational costs already
              incurred with our supplier partners. All cancellations must be made
              in writing via email to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              2. Refund Schedule
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-border">
              <table className="w-full">
                <thead className="bg-brand-mint">
                  <tr>
                    <th className="px-5 py-3 text-left font-ui text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      Cancellation Period
                    </th>
                    <th className="px-5 py-3 text-left font-ui text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      Refund Amount
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-white">
                  {CANCELLATION_TABLE.map((row) => (
                    <tr key={row.period}>
                      <td className="px-5 py-3 font-body text-sm text-foreground">
                        {row.period}
                      </td>
                      <td className="px-5 py-3 font-ui text-sm font-semibold text-foreground">
                        {row.refund}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              3. Force Majeure
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              In the event of force majeure — including but not limited to
              natural disasters, pandemics, government travel bans, war, or civil
              unrest — cancellation terms will be assessed on a case-by-case
              basis. We will make every effort to reschedule your trip or
              provide the maximum possible refund, taking into account
              irrecoverable costs already paid to suppliers.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              4. Cancellation by the Company
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              In rare cases, we may need to cancel a tour due to safety concerns,
              insufficient minimum group size, or force majeure events. In such
              cases, you will receive a full refund of all payments made, or the
              option to transfer to an alternative departure date or tour at no
              additional cost.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              5. Refund Process
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              Approved refunds will be processed within 14 business days of
              cancellation confirmation, using the same payment method as the
              original transaction. Bank transfer refunds may take an additional
              5–7 business days to appear in your account depending on your
              bank.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-bold text-brand-primary">
              6. Travel Insurance
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">
              We strongly recommend purchasing comprehensive travel insurance
              that includes trip cancellation coverage. This can protect your
              investment in cases where our cancellation policy does not provide
              a full refund. Insurance is mandatory for adventure and trekking
              tours.
            </p>
          </section>

          <div className="rounded-xl bg-brand-mint p-6">
            <p className="font-body text-sm text-muted">
              To cancel a booking, email us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-brand-primary hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              with your booking reference number. Our team will confirm the
              cancellation and applicable refund within 2 business days.
            </p>
          </div>
        </div>
      </Container>
    </>
  );
}
