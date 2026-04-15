import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ChevronDown, Search } from "lucide-react";

const FAQ_CATEGORIES = [
  {
    category: "Booking & Payment",
    questions: [
      {
        q: "How do I book a tour with Asia Creative Travel?",
        a: "Simply fill out an inquiry form on any tour page, use our Tailor-Made form, or contact us directly via email or phone. Our travel experts will respond within 24 hours with a detailed itinerary and quote.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept bank transfer (wire transfer), credit cards (Visa and Mastercard), and PayPal. A 30% deposit is required to confirm your booking, with the balance due 30 days before departure.",
      },
      {
        q: "Are your prices in USD?",
        a: "Yes, all our tour prices are quoted in US Dollars (USD) unless otherwise specified. This provides a clear, internationally recognized benchmark for all our clients worldwide.",
      },
      {
        q: "Do I need to pay the full amount upfront?",
        a: "No. We require a 30% deposit to secure your booking. The remaining 70% is due 30 days before your departure date.",
      },
    ],
  },
  {
    category: "Tours & Itineraries",
    questions: [
      {
        q: "Can I customize a tour itinerary?",
        a: "Absolutely! Customization is our specialty. You can modify any existing tour or request a completely tailor-made itinerary. Our product team will design a personalized trip based on your preferences, budget, and travel style.",
      },
      {
        q: "What is the difference between private and group tours?",
        a: "Private tours are exclusively for your party with a dedicated guide and vehicle, offering maximum flexibility. Group tours join other travelers at scheduled dates, offering a more social experience at a lower price point.",
      },
      {
        q: "What is a DMC and why should I book through one?",
        a: "A DMC (Destination Management Company) is a local operator that designs and handles all on-ground logistics. Booking through a DMC like Asia Creative Travel means you get direct pricing, authentic local knowledge, and dedicated on-trip support — no middlemen.",
      },
      {
        q: "Do you offer tours for solo travelers?",
        a: "Yes! We welcome solo travelers and can design private tours tailored to individual exploration. We also offer occasional small-group departures where solo travelers can join others.",
      },
    ],
  },
  {
    category: "Travel Logistics",
    questions: [
      {
        q: "Do I need a visa for Vietnam, Cambodia, or Laos?",
        a: "Most nationalities need a visa for these countries. Vietnam offers e-visas, Cambodia has visa-on-arrival and e-visa options, and Laos provides visa-on-arrival at major entry points. Visit our Visa Info page for detailed requirements by nationality.",
      },
      {
        q: "What is the best time to visit Southeast Asia?",
        a: "The best time varies by region. Generally, October to April offers the most pleasant weather across Indochina. However, each destination has its own microclimate — contact us for specific advice based on your chosen destinations.",
      },
      {
        q: "Are airport transfers included in tour packages?",
        a: "Yes, all our tour packages include airport pickup and drop-off transfers. Our driver will meet you at the arrivals hall with a name sign.",
      },
      {
        q: "What type of accommodation do you use?",
        a: "We use a range of accommodations from comfortable 3-star hotels to luxury 5-star resorts, depending on the tour category. All properties are personally vetted by our team. Upgrades and specific hotel requests are always possible.",
      },
    ],
  },
  {
    category: "Cancellation & Support",
    questions: [
      {
        q: "What is your cancellation policy?",
        a: "Cancellations 60+ days before departure receive a full refund minus an admin fee. 30-59 days: 50% refund. 15-29 days: 25% refund. Less than 15 days: no refund. Force majeure situations are assessed case by case. See our full Cancellation Policy for details.",
      },
      {
        q: "Do you provide travel insurance?",
        a: "We strongly recommend comprehensive travel insurance and can advise on suitable providers. Insurance is mandatory for adventure and trekking tours. We do not sell insurance directly but can help you find appropriate coverage.",
      },
      {
        q: "What support is available during my trip?",
        a: "Our local support team is available 24/7 during your trip. You'll receive a local emergency phone number, WhatsApp contact, and your guide's direct number. Any issue is resolved in real time.",
      },
    ],
  },
  {
    category: "B2B Partners",
    questions: [
      {
        q: "Do you work with travel agents and tour operators?",
        a: "Yes! We have a dedicated B2B program for travel agents, tour operators, and wholesale partners. We offer competitive net rates, dedicated account managers, and fast response times.",
      },
      {
        q: "How do I become a B2B partner?",
        a: "Visit our B2B Partners page and fill out the partnership registration form. Our B2B team will review your application and respond within 48 hours with partnership details and rate sheets.",
      },
    ],
  },
];

export default function FAQPage() {
  const allFaqs = FAQ_CATEGORIES.flatMap((cat) =>
    cat.questions.map((q) => ({
      "@type": "Question" as const,
      name: q.q,
      acceptedAnswer: { "@type": "Answer" as const, text: q.a },
    }))
  );

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs,
  };

  return (
    <>
      <JsonLd data={schemaData} />

      {/* Hero */}
      <section className="relative flex min-h-[35vh] items-end overflow-hidden bg-brand-primary">
        <div className="absolute inset-0 bg-brand-primary" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Got Questions?
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Everything you need to know about traveling with Asia Creative
            Travel. Can&apos;t find your answer? Contact us directly.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "FAQ", href: "/faq" }]} />
      </Container>

      <Container className="pb-20">
        {/* Quick Jump */}
        <div className="mb-10 flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <a
              key={cat.category}
              href={`#${cat.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="rounded-full border border-border bg-white px-4 py-2 font-ui text-sm font-medium text-foreground transition-all hover:border-brand-primary hover:bg-brand-mint hover:text-brand-primary"
            >
              {cat.category}
            </a>
          ))}
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {FAQ_CATEGORIES.map((cat) => (
            <div
              key={cat.category}
              id={cat.category.toLowerCase().replace(/\s+/g, "-")}
            >
              <h2 className="font-heading text-2xl font-bold text-brand-primary">
                {cat.category}
              </h2>
              <div className="mt-4 space-y-3">
                {cat.questions.map((faq) => (
                  <details
                    key={faq.q}
                    className="group rounded-xl border border-border bg-white"
                  >
                    <summary className="flex cursor-pointer items-center justify-between p-5 list-none">
                      <h3 className="pr-4 font-heading text-base font-semibold text-foreground group-open:text-brand-primary">
                        {faq.q}
                      </h3>
                      <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-border px-5 pb-5 pt-3">
                      <p className="font-body text-sm leading-relaxed text-muted">
                        {faq.a}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8 text-center sm:p-12">
          <Search className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-4 font-heading text-2xl font-bold text-brand-primary">
            Still Have Questions?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-muted">
            Our team is happy to help with any questions about your upcoming
            trip, our services, or partnership opportunities.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-brand-amber px-6 py-3 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
            >
              Contact Us
            </Link>
            <Link
              href="/visa-info"
              className="rounded-lg border-2 border-brand-primary px-6 py-3 font-ui text-sm font-bold text-brand-primary hover:bg-brand-primary hover:text-white"
            >
              Visa Information
            </Link>
          </div>
        </div>
      </Container>
    </>
  );
}
