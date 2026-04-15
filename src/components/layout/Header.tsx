"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { DESTINATIONS, TOUR_STYLES, SITE_CONFIG } from "@/lib/constants";

export function Header() {
  const t = useTranslations();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const singleCountries = DESTINATIONS.filter((d) => d.countries.length === 1);
  const multiCountries = DESTINATIONS.filter((d) => d.countries.length > 1);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-[var(--shadow-nav)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img
              src={SITE_CONFIG.logoUrl}
              alt="Asia Creative Travel"
              className={`h-10 w-auto transition-all ${
                scrolled ? "" : "brightness-0 invert"
              }`}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {/* Tours Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("tours")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`flex items-center gap-1 rounded-lg px-4 py-2 font-ui text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-foreground hover:bg-brand-mint"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {t("nav.tours")}
                <ChevronDown className="h-4 w-4" />
              </button>

              {activeMenu === "tours" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-80 rounded-xl bg-white p-5 shadow-xl">
                    <p className="mb-3 font-ui text-xs font-semibold uppercase tracking-wider text-muted">
                      Single Country
                    </p>
                    {singleCountries.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/tours/${dest.slug}`}
                        className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint"
                      >
                        {dest.label}
                      </Link>
                    ))}
                    <hr className="my-3 border-border" />
                    <p className="mb-3 font-ui text-xs font-semibold uppercase tracking-wider text-muted">
                      Multi-Country
                    </p>
                    {multiCountries.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/tours/${dest.slug}`}
                        className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint"
                      >
                        {dest.label}
                      </Link>
                    ))}
                    <hr className="my-3 border-border" />
                    <Link
                      href="/tours"
                      className="block rounded-lg px-3 py-2 font-ui text-sm font-semibold text-brand-primary hover:bg-brand-mint"
                    >
                      {t("destinations.viewAll")} →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Tour Styles Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("styles")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`flex items-center gap-1 rounded-lg px-4 py-2 font-ui text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-foreground hover:bg-brand-mint"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {t("nav.tourStyles")}
                <ChevronDown className="h-4 w-4" />
              </button>

              {activeMenu === "styles" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-56 rounded-xl bg-white p-3 shadow-xl">
                    {TOUR_STYLES.map((style) => (
                      <Link
                        key={style.slug}
                        href={`/styles/${style.slug}`}
                        className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint"
                      >
                        {style.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu("about")}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button
                className={`flex items-center gap-1 rounded-lg px-4 py-2 font-ui text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-foreground hover:bg-brand-mint"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {t("nav.about")}
                <ChevronDown className="h-4 w-4" />
              </button>

              {activeMenu === "about" && (
                <div className="absolute left-0 top-full pt-2">
                  <div className="w-56 rounded-xl bg-white p-3 shadow-xl">
                    <Link href="/about" className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint">
                      {t("about.aboutUs")}
                    </Link>
                    <Link href="/about/team" className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint">
                      {t("about.ourTeam")}
                    </Link>
                    <Link href="/about/registration" className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint">
                      {t("about.registration")}
                    </Link>
                    <Link href="/about/why-us" className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint">
                      {t("about.whyUs")}
                    </Link>
                    <Link href="/about/policy" className="block rounded-lg px-3 py-2 font-ui text-sm text-foreground hover:bg-brand-mint">
                      {t("about.policy")}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Simple Links */}
            <Link
              href="/b2b"
              className={`rounded-lg px-4 py-2 font-ui text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground hover:bg-brand-mint"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("nav.b2b")}
            </Link>
            <Link
              href="/blog"
              className={`rounded-lg px-4 py-2 font-ui text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground hover:bg-brand-mint"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("nav.blog")}
            </Link>
            <Link
              href="/contact"
              className={`rounded-lg px-4 py-2 font-ui text-sm font-medium transition-colors ${
                scrolled
                  ? "text-foreground hover:bg-brand-mint"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {t("nav.contact")}
            </Link>
          </nav>

          {/* Right Side */}
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitcher scrolled={scrolled} />
            <Link
              href="/tailor-made"
              className="rounded-lg bg-brand-amber px-5 py-2.5 font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110"
            >
              {t("nav.tailorMade")}
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className={`h-6 w-6 ${scrolled ? "text-foreground" : "text-white"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${scrolled ? "text-foreground" : "text-white"}`} />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
