import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { Globe, FileText, Clock, DollarSign, ChevronDown } from "lucide-react";

const VISA_DATA = [
  {
    country: "Vietnam",
    flag: "🇻🇳",
    id: "vietnam",
    methods: [
      {
        title: "E-Visa (Recommended)",
        description:
          "Available for citizens of 80+ countries. Single entry, valid for up to 90 days. Apply online through the official Vietnam Immigration portal.",
        processing: "3–5 business days",
        cost: "From $25 USD",
        validity: "Up to 90 days, single/multiple entry",
      },
      {
        title: "Visa on Arrival",
        description:
          "Available at international airports (Hanoi, Ho Chi Minh City, Da Nang). Requires a pre-approved letter from a Vietnamese sponsor or travel agency.",
        processing: "1–2 business days for approval letter",
        cost: "From $25 USD + $25 stamping fee",
        validity: "30–90 days",
      },
      {
        title: "Visa Exemption",
        description:
          "Citizens of select countries (UK, France, Germany, Italy, Spain, Japan, South Korea, and others) may enter Vietnam visa-free for up to 45 days.",
        processing: "No processing needed",
        cost: "Free",
        validity: "Up to 45 days",
      },
    ],
  },
  {
    country: "Cambodia",
    flag: "🇰🇭",
    id: "cambodia",
    methods: [
      {
        title: "E-Visa",
        description:
          "Available for most nationalities. Apply online through the official Cambodia e-Visa website. Single entry, valid for 30 days.",
        processing: "3 business days",
        cost: "$36 USD",
        validity: "30 days, single entry",
      },
      {
        title: "Visa on Arrival",
        description:
          "Available at major entry points including Phnom Penh and Siem Reap airports, and select land borders. Bring a passport photo and USD cash.",
        processing: "On the spot",
        cost: "$30 USD (Tourist Visa)",
        validity: "30 days, extendable",
      },
    ],
  },
  {
    country: "Laos",
    flag: "🇱🇦",
    id: "laos",
    methods: [
      {
        title: "Visa on Arrival",
        description:
          "Available at major entry points including Wattay International Airport (Vientiane), Luang Prabang Airport, and select border crossings. Bring a passport photo and USD cash.",
        processing: "On the spot (15–30 minutes)",
        cost: "$30–42 USD (varies by nationality)",
        validity: "30 days",
      },
      {
        title: "E-Visa",
        description:
          "Recently introduced for select nationalities. Apply through the official Lao e-Visa portal before travel.",
        processing: "3–5 business days",
        cost: "$50 USD",
        validity: "30 days, single entry",
      },
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "Can Asia Creative Travel help with visa arrangements?",
    a: "While we cannot process visas directly, our team provides detailed guidance for your specific nationality, assists with approval letters for Vietnam visa on arrival, and ensures you have all the information needed before travel.",
  },
  {
    q: "Do I need a visa if I'm traveling to multiple countries?",
    a: "Yes, you typically need separate visas for each country. For multi-country tours (Vietnam + Cambodia + Laos), we'll provide you with a complete visa checklist specific to your nationality and itinerary.",
  },
  {
    q: "What if my visa application is rejected?",
    a: "Visa rejections are rare for tourism purposes. If it happens, contact us immediately and we'll help you explore alternative options or adjust your itinerary accordingly.",
  },
];

export default function VisaInfoPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={schemaData} />

      {/* Hero */}
      <section className="bg-brand-primary pb-10 pt-32">
        <Container>
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Travel Essentials
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Visa Information
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Everything you need to know about visa requirements for Vietnam,
            Cambodia, and Laos — updated for 2025/2026.
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Visa Information", href: "/visa-info" }]} />
      </Container>

      <Container className="pb-20">
        {/* Quick Jump */}
        <div className="mb-10 flex flex-wrap gap-3">
          {VISA_DATA.map((v) => (
            <a
              key={v.id}
              href={`#${v.id}`}
              className="flex items-center gap-2 rounded-full border border-border bg-white px-5 py-2.5 font-ui text-sm font-medium text-foreground transition-all hover:border-brand-primary hover:bg-brand-mint hover:text-brand-primary"
            >
              <span className="text-lg">{v.flag}</span>
              {v.country}
            </a>
          ))}
        </div>

        {/* Visa Sections */}
        <div className="space-y-12">
          {VISA_DATA.map((country) => (
            <div key={country.id} id={country.id}>
              <h2 className="flex items-center gap-3 font-heading text-2xl font-bold text-brand-primary">
                <span className="text-3xl">{country.flag}</span>
                {country.country} Visa
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {country.methods.map((method) => (
                  <div
                    key={method.title}
                    className="rounded-xl border border-border bg-white p-6"
                  >
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {method.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                      {method.description}
                    </p>
                    <dl className="mt-4 space-y-2 border-t border-border pt-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-brand-amber" />
                        <dt className="font-ui text-xs text-muted">Processing:</dt>
                        <dd className="font-ui text-xs font-semibold text-foreground">
                          {method.processing}
                        </dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-brand-amber" />
                        <dt className="font-ui text-xs text-muted">Cost:</dt>
                        <dd className="font-ui text-xs font-semibold text-foreground">
                          {method.cost}
                        </dd>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-brand-amber" />
                        <dt className="font-ui text-xs text-muted">Validity:</dt>
                        <dd className="font-ui text-xs font-semibold text-foreground">
                          {method.validity}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="font-heading text-2xl font-bold text-brand-primary">
            Visa FAQ
          </h2>
          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((faq) => (
              <details key={faq.q} className="group rounded-xl border border-border bg-white">
                <summary className="flex cursor-pointer items-center justify-between p-5 list-none">
                  <h3 className="pr-4 font-heading text-base font-semibold text-foreground group-open:text-brand-primary">
                    {faq.q}
                  </h3>
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
                </summary>
                <div className="border-t border-border px-5 pb-5 pt-3">
                  <p className="font-body text-sm leading-relaxed text-muted">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8 text-center sm:p-12">
          <Globe className="mx-auto h-10 w-10 text-brand-primary" />
          <h2 className="mt-4 font-heading text-2xl font-bold text-brand-primary">
            Need Help With Your Visa?
          </h2>
          <p className="mx-auto mt-3 max-w-lg font-body text-muted">
            Our team can provide visa guidance specific to your nationality and
            itinerary. Get in touch and we&apos;ll sort it out for you.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-brand-amber px-8 py-3 font-ui text-sm font-bold text-brand-navy hover:brightness-110"
          >
            Contact Us
          </Link>
        </div>
      </Container>
    </>
  );
}
