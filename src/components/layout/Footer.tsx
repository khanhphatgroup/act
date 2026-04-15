import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Mail, Phone, MapPin, Shield, PhoneCall } from "lucide-react";
import { TOUR_STYLES, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <img
                src={SITE_CONFIG.logoUrl}
                alt="Asia Creative Travel"
                className="h-12 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-4 font-body text-sm leading-relaxed text-white/60">
              {t("footer.tagline")}
            </p>
            {/* Social Links */}
            <div className="mt-6 flex gap-3">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-ui text-xs font-bold text-white/70 transition-colors hover:bg-brand-amber hover:text-brand-navy"
              >
                IG
              </a>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-ui text-xs font-bold text-white/70 transition-colors hover:bg-brand-amber hover:text-brand-navy"
              >
                in
              </a>
              <a
                href={SITE_CONFIG.social.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TripAdvisor"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-ui text-xs font-bold text-white/70 transition-colors hover:bg-brand-amber hover:text-brand-navy"
              >
                TA
              </a>
              <a
                href={SITE_CONFIG.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-ui text-xs font-bold text-white/70 transition-colors hover:bg-brand-amber hover:text-brand-navy"
              >
                X
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-brand-amber">
              {t("footer.quickLinks")}
            </h3>
            <ul className="mt-4 space-y-3">
              <li><Link href="/about" className="font-body text-sm text-white/60 hover:text-white">{t("about.aboutUs")}</Link></li>
              <li><Link href="/tours" className="font-body text-sm text-white/60 hover:text-white">{t("nav.tours")}</Link></li>
              <li><Link href="/b2b" className="font-body text-sm text-white/60 hover:text-white">{t("nav.b2b")}</Link></li>
              <li><Link href="/blog" className="font-body text-sm text-white/60 hover:text-white">{t("nav.blog")}</Link></li>
              <li><Link href="/tailor-made" className="font-body text-sm text-white/60 hover:text-white">{t("nav.tailorMade")}</Link></li>
              <li><Link href="/contact" className="font-body text-sm text-white/60 hover:text-white">{t("nav.contact")}</Link></li>
            </ul>
          </div>

          {/* Column 3: Tour Styles */}
          <div>
            <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-brand-amber">
              {t("footer.tourStyles")}
            </h3>
            <ul className="mt-4 space-y-3">
              {TOUR_STYLES.map((style) => (
                <li key={style.slug}>
                  <Link
                    href={`/styles/${style.slug}`}
                    className="font-body text-sm text-white/60 hover:text-white"
                  >
                    {style.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-brand-amber">
              {t("nav.contact")}
            </h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" />
                <span className="font-body text-sm text-white/60">
                  {SITE_CONFIG.offices[0].address}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-amber" />
                <a href={`tel:${SITE_CONFIG.phone}`} className="font-body text-sm text-white/60 hover:text-white">
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 shrink-0 text-brand-amber" />
                <a href={`tel:${SITE_CONFIG.hotline}`} className="font-body text-sm text-white/60 hover:text-white">
                  {SITE_CONFIG.hotline} (WhatsApp, Viber)
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-amber" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="font-body text-sm text-white/60 hover:text-white">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Certification Badges */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center gap-4">
            <p className="font-ui text-xs font-semibold uppercase tracking-wider text-white/40">
              Trusted & Certified
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {[
                { name: "Vietnam Tourism Licensed", abbr: "VNAT" },
                { name: "TripAdvisor Rated", abbr: "TA" },
                { name: "Responsible Travel", abbr: "RT" },
                { name: "Sustainable Tourism", abbr: "ST" },
              ].map((badge) => (
                <div
                  key={badge.name}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2"
                >
                  <Shield className="h-4 w-4 text-brand-amber" />
                  <div>
                    <p className="font-ui text-xs font-bold text-white/80">
                      {badge.abbr}
                    </p>
                    <p className="font-ui text-[10px] text-white/40">
                      {badge.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="font-body text-xs text-white/40">
              {t("footer.copyright", { year: String(year) })}
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link href="/terms" className="font-body text-xs text-white/40 hover:text-white">
                {t("footer.terms")}
              </Link>
              <Link href="/privacy-policy" className="font-body text-xs text-white/40 hover:text-white">
                {t("footer.privacy")}
              </Link>
              <Link href="/booking-conditions" className="font-body text-xs text-white/40 hover:text-white">
                {t("footer.bookingConditions")}
              </Link>
              <Link href="/cancellation-policy" className="font-body text-xs text-white/40 hover:text-white">
                {t("footer.cancellation")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
