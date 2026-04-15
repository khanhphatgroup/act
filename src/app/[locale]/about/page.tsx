import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/constants";
import {
  Users,
  FileCheck,
  ThumbsUp,
  Leaf,
  Globe,
  Heart,
  Lightbulb,
  Shield,
} from "lucide-react";

const ABOUT_LINKS = [
  {
    href: "/about/team",
    icon: Users,
    title: "Management Board",
    description:
      "Meet the passionate team of travel experts behind every journey we create.",
  },
  {
    href: "/about/registration",
    icon: FileCheck,
    title: "Company Registration",
    description:
      "Our official business license, certifications, and office locations across Asia.",
  },
  {
    href: "/about/why-us",
    icon: ThumbsUp,
    title: "Why Booking With Us",
    description:
      "Trust, knowledge, value, and 24/7 personal support — discover what sets us apart.",
  },
  {
    href: "/about/policy",
    icon: Leaf,
    title: "Sustainable Travel",
    description:
      "Our commitment to responsible tourism, environmental care, and community support.",
  },
];

const VALUES = [
  {
    icon: Globe,
    title: "Local Expertise",
    description:
      "Born and raised in Vietnam, our team brings genuine insider knowledge. We are Vietnam's travel specialists with years of industry experience — every specialist has traveled extensively across our destinations.",
  },
  {
    icon: Lightbulb,
    title: "Original Value, High Quality",
    description:
      "Our guiding principle is 'Original Value — High Quality.' Every tour is designed from scratch featuring lesser-visited destinations alongside iconic highlights, delivering exceptional experiences at appropriate pricing.",
  },
  {
    icon: Shield,
    title: "Trust & Reliability",
    description:
      "Licensed by VNAT and backed by years of operational excellence. We get it right or we make it right — your peace of mind is built into every booking with full financial security.",
  },
  {
    icon: Heart,
    title: "Sustainable & Responsible",
    description:
      "We are committed to tourism that benefits local communities, preserves cultural heritage, and protects the environment. From animal welfare to carbon reduction, sustainability guides every decision.",
  },
];

export default function AboutPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_CONFIG.legalName,
    description:
      "Vietnam & Indochina's trusted DMC specializing in high-quality, memorable private customized tours in Vietnam, Laos, and Cambodia.",
    foundingDate: "2018",
    founder: {
      "@type": "Person",
      name: "Nguyen Thi Thu Phuong (Nancy)",
    },
    areaServed: ["Vietnam", "Cambodia", "Laos"],
    url: SITE_CONFIG.url,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "8th floor, Dai An building, 36-38 Dai An Street",
      addressLocality: "Hanoi",
      addressCountry: "VN",
    },
  };

  return (
    <>
      <JsonLd data={schemaData} />

      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1528127269322-539801943592?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Established {SITE_CONFIG.foundedYear}
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Our Story", href: "/about" }]} />
      </Container>

      <Container className="pb-20">
        {/* Our Story */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            From Passion to Purpose
          </h2>
          <p className="mt-6 font-body text-body leading-relaxed text-muted">
            Asia Creative Travel Ltd was established in 2018 by Ms. Nguyen Thi
            Thu Phuong (Nancy), who studied economics at the National Economics
            University in Hanoi and began her journey in the tourism industry in
            2009 as an operator and sales executive. After nearly a decade of
            mastering the art of travel design, Nancy founded Asia Creative
            Travel with a clear vision: to deliver original value and high
            quality in every journey.
          </p>
          <p className="mt-4 font-body text-body leading-relaxed text-muted">
            Today, we specialize in incoming travel services for leisure groups,
            business travelers, and FIT (Free Independent Travelers) clients. Our
            strength lies in designing high-quality, memorable private customized
            tours across Vietnam, Laos, and Cambodia — featuring unique
            itineraries that take travelers beyond the obvious to discover
            lesser-visited destinations alongside iconic highlights.
          </p>
          <p className="mt-4 font-body text-body leading-relaxed text-muted">
            From classic tour packages and adventure tours to family holidays and
            MICE events, our young, dynamic team brings creativity, enthusiasm,
            and deep local expertise to every itinerary. With offices in Hanoi,
            New Delhi, and Jakarta, we serve travelers from around the globe with
            one simple promise: exceptional experiences at appropriate pricing.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: "Since 2009", label: "Industry Experience" },
            { value: "50+", label: "Tour Packages" },
            { value: "3", label: "Offices Across Asia" },
            { value: "24/7", label: "On-Trip Support" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-brand-mint p-6 text-center"
            >
              <p className="font-heading text-3xl font-bold text-brand-primary">
                {stat.value}
              </p>
              <p className="mt-1 font-ui text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="mt-20 grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl bg-brand-primary p-8">
            <h3 className="font-heading text-xl font-bold text-brand-amber">
              Our Mission
            </h3>
            <p className="mt-4 font-body text-sm leading-relaxed text-white/80">
              To deliver exceptional travel services at appropriate pricing,
              helping every client maximize the value of their journey. We
              operate under the principle of &ldquo;Original Value — High
              Quality,&rdquo; ensuring that each itinerary creates lasting
              memories.
            </p>
          </div>
          <div className="rounded-2xl bg-brand-navy p-8">
            <h3 className="font-heading text-xl font-bold text-brand-amber">
              Our Vision
            </h3>
            <p className="mt-4 font-body text-sm leading-relaxed text-white/80">
              To become one of the leading, prestigious, and established travel
              companies in the Indochina market — building a global tourism brand
              recognized for creativity, reliability, and authentic experiences
              that connect travelers with the soul of Southeast Asia.
            </p>
          </div>
        </div>

        {/* Our Values */}
        <div className="mt-20">
          <h2 className="text-center font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            What Drives Us
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div key={value.title} className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-mint">
                  <value.icon className="h-6 w-6 text-brand-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-1 font-body text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links to Sub-pages */}
        <div className="mt-20">
          <h2 className="text-center font-heading text-2xl font-bold text-brand-primary sm:text-3xl">
            Learn More About Us
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {ABOUT_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex gap-4 rounded-xl border border-border bg-white p-6 transition-all hover:border-brand-primary hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-mint transition-colors group-hover:bg-brand-primary">
                  <link.icon className="h-6 w-6 text-brand-primary transition-colors group-hover:text-white" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground group-hover:text-brand-primary">
                    {link.title}
                  </h3>
                  <p className="mt-1 font-body text-sm text-muted">
                    {link.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
