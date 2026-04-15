import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SITE_CONFIG } from "@/lib/constants";
import { FileCheck, Building2, MapPin, Phone, Mail } from "lucide-react";

export default function RegistrationPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[35vh] items-end overflow-hidden bg-brand-primary">
        <div className="absolute inset-0 bg-brand-primary" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Licensed & Certified
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Company Registration
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Full transparency — our official business registration, licenses,
            and office locations for your complete peace of mind.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "Our Story", href: "/about" },
            { label: "Company Registration", href: "/about/registration" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        {/* Company Info */}
        <div className="rounded-2xl border border-border bg-white p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand-mint">
              <Building2 className="h-7 w-7 text-brand-primary" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-foreground">
                {SITE_CONFIG.legalName}
              </h2>
              <p className="font-ui text-sm text-muted">
                Established {SITE_CONFIG.foundedYear} &middot; Hanoi, Vietnam
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-ui text-xs font-semibold uppercase tracking-wider text-muted">
                Business Type
              </dt>
              <dd className="mt-1 font-body text-sm text-foreground">
                Destination Management Company (DMC) — International Tour
                Operator
              </dd>
            </div>
            <div>
              <dt className="font-ui text-xs font-semibold uppercase tracking-wider text-muted">
                Services
              </dt>
              <dd className="mt-1 font-body text-sm text-foreground">
                Incoming travel services for leisure, business & FIT clients
              </dd>
            </div>
            <div>
              <dt className="font-ui text-xs font-semibold uppercase tracking-wider text-muted">
                Destinations
              </dt>
              <dd className="mt-1 font-body text-sm text-foreground">
                Vietnam, Cambodia, Laos (Indochina)
              </dd>
            </div>
            <div>
              <dt className="font-ui text-xs font-semibold uppercase tracking-wider text-muted">
                Founded By
              </dt>
              <dd className="mt-1 font-body text-sm text-foreground">
                Ms. Nguyen Thi Thu Phuong (Nancy)
              </dd>
            </div>
          </div>
        </div>

        {/* Licenses */}
        <div className="mt-12">
          <h2 className="font-heading text-2xl font-bold text-brand-primary">
            Licenses & Certifications
          </h2>
          <p className="mt-2 font-body text-muted">
            Asia Creative Travel is a fully licensed international tour operator
            registered in Vietnam with authorization from VNAT.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-white p-6">
              <FileCheck className="h-8 w-8 text-brand-primary" />
              <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                International Travel License
              </h3>
              <p className="mt-1 font-body text-sm text-muted">
                Issued by Vietnam National Administration of Tourism (VNAT).
                Authorized to conduct international inbound and outbound tour
                operations.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-white p-6">
              <Building2 className="h-8 w-8 text-brand-primary" />
              <h3 className="mt-3 font-heading text-lg font-semibold text-foreground">
                Business Registration Certificate
              </h3>
              <p className="mt-1 font-body text-sm text-muted">
                Registered with the Hanoi Department of Planning and Investment.
                Fully compliant with Vietnamese business regulations.
              </p>
            </div>
          </div>
        </div>

        {/* Office Locations */}
        <div className="mt-12">
          <h2 className="font-heading text-2xl font-bold text-brand-primary">
            Our Offices
          </h2>
          <p className="mt-2 font-body text-muted">
            Three offices across Asia to serve you better.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.offices.map((office) => (
              <div
                key={office.city}
                className="rounded-xl border border-border bg-white p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-mint">
                    <MapPin className="h-5 w-5 text-brand-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {office.city}, {office.country}
                    </h3>
                    <p className="font-ui text-xs font-semibold uppercase text-brand-amber">
                      {office.type}
                    </p>
                  </div>
                </div>
                <p className="mt-4 font-body text-sm leading-relaxed text-muted">
                  {office.address}
                </p>
                <div className="mt-3 space-y-1">
                  <p className="flex items-center gap-2 font-ui text-sm text-foreground">
                    <Phone className="h-3.5 w-3.5 text-brand-amber" />
                    {office.phone}
                  </p>
                  <p className="flex items-center gap-2 font-ui text-sm text-brand-primary">
                    <Mail className="h-3.5 w-3.5 text-brand-amber" />
                    {office.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Note */}
        <div className="mt-12 rounded-2xl bg-brand-mint p-8">
          <h3 className="font-heading text-lg font-bold text-brand-primary">
            Legal Information
          </h3>
          <p className="mt-3 font-body text-sm leading-relaxed text-muted">
            {SITE_CONFIG.legalName} is incorporated under the laws of Vietnam
            with full authorization to conduct international inbound and outbound
            tour operations. We maintain comprehensive liability insurance and
            comply with all regulatory requirements of the Vietnam National
            Administration of Tourism (VNAT). Copies of our licenses and
            certificates are available upon request at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-brand-primary hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </>
  );
}
