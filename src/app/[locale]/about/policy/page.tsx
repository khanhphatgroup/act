import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import {
  Leaf,
  Users,
  Globe,
  HeartHandshake,
  PawPrint,
  ChevronDown,
  FileText,
} from "lucide-react";

const POLICIES = [
  {
    icon: Users,
    title: "Commit to Our People",
    summary:
      "We ensure fair employment practices, safe working conditions, and equal opportunities for all staff in accordance with Vietnam's Labor Law.",
    highlights: [
      "Freedom of employment with proper notice periods",
      "Minimum wage compliance and overtime compensation",
      "Medical and liability insurance for all employees",
      "Paid holidays, sick leave, and maternity benefits",
      "Periodic training and professional development",
      "Strong opposition to child exploitation and discrimination",
      "Equal access to training regardless of gender, religion, or background",
    ],
  },
  {
    icon: Globe,
    title: "Care About the Environment",
    summary:
      "We actively reduce our environmental footprint through office practices, partner selection, and tour operations — from carbon offset to waste reduction.",
    highlights: [
      "Energy and water reduction in office operations",
      "Eco-friendly printing and bulk purchasing",
      "CO2 emission calculation and compensation programs",
      "Recycling policies and plastic bottle reduction",
      "Sustainable transport and remote work encouragement",
      "Protection of historical and cultural sites during tours",
      "No souvenirs made from threatened species",
    ],
  },
  {
    icon: HeartHandshake,
    title: "Responsible Travel Practices",
    summary:
      "Five pillars guide our approach: environmental care, community support, carbon reduction, animal welfare, and workplace equality.",
    highlights: [
      "Encourage locally-owned accommodation and local products",
      "Support local communities with employment and fair trade",
      "Promote public transport and emission-compliant vehicles",
      "Strict animal welfare standards for all wildlife excursions",
      "Equal opportunities at the workplace regardless of background",
      "Maintain donation programs for orphanages and ethnic minority schools",
    ],
  },
  {
    icon: PawPrint,
    title: "Animal Welfare",
    summary:
      "We recognize the importance of animal welfare in tourism and carefully select local suppliers who share our commitment to animal protection.",
    highlights: [
      "Oppose all illegal practices with negative effects on animal protection",
      "Careful selection of wildlife excursion suppliers",
      "Educate travelers on responsible wildlife interaction",
      "Guidelines for visiting protected areas and national parks",
      "No support for attractions involving animal cruelty",
    ],
  },
  {
    icon: Leaf,
    title: "Customer Care & Sustainability",
    summary:
      "From pre-booking to post-trip, we integrate sustainability into the entire customer journey — informing, guiding, and inspiring responsible travel.",
    highlights: [
      "Accurate pre-booking information and environmental impact disclosure",
      "Cultural heritage and sustainability tips during tours",
      "Encourage local restaurants, shops, and transport",
      "24/7 emergency contact and health & safety information",
      "Post-trip satisfaction measurement including sustainability feedback",
      "Clear complaint procedures and continuous improvement",
    ],
  },
];

export default function PolicyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[35vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Our Commitment
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Sustainable Travel
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            We build the best experiences for our customers while causing no harm
            to communities — inspiring long-term, responsible tourism.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Our Story", href: "/about" },
            { label: "Sustainable Travel", href: "/about/policy" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        {/* Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-body text-body leading-relaxed text-muted">
            At Asia Creative Travel, our core reason for being is to build the
            best products for customers, to cause no harm to the community, and
            to inspire and implement actions on the basis of a long-term tourism
            business. Sustainability is not an afterthought — it is woven into
            every decision we make.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="mt-12 space-y-6">
          {POLICIES.map((policy) => (
            <details
              key={policy.title}
              className="group rounded-2xl border border-border bg-white"
              open
            >
              <summary className="flex cursor-pointer items-center justify-between p-6 list-none">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-mint">
                    <policy.icon className="h-6 w-6 text-brand-primary" />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-foreground">
                    {policy.title}
                  </h2>
                </div>
                <ChevronDown className="h-5 w-5 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-border px-6 pb-6 pt-4">
                <p className="font-body text-sm leading-relaxed text-muted">
                  {policy.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {policy.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 font-body text-sm text-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>

        {/* Legal Links */}
        <div className="mt-16 rounded-2xl bg-brand-mint p-8">
          <h3 className="font-heading text-lg font-bold text-brand-primary">
            Full Legal Documents
          </h3>
          <p className="mt-2 font-body text-sm text-muted">
            For complete details, please refer to our full legal documents:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {[
              { label: "Terms & Conditions", href: "/terms" },
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Booking Conditions", href: "/booking-conditions" },
              { label: "Cancellation Policy", href: "/cancellation-policy" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1 rounded-lg border border-brand-primary/20 bg-white px-4 py-2 font-ui text-sm font-medium text-brand-primary transition-all hover:bg-brand-primary hover:text-white"
              >
                <FileText className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
