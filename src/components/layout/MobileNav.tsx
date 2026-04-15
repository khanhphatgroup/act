"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ChevronDown } from "lucide-react";
import { DESTINATIONS, TOUR_STYLES } from "@/lib/constants";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const t = useTranslations();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggle = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-80 overflow-y-auto bg-white shadow-xl">
        <div className="pt-20 pb-6 px-5">
          {/* Tours */}
          <div className="border-b border-border">
            <button
              onClick={() => toggle("tours")}
              className="flex w-full items-center justify-between py-4 font-ui text-sm font-semibold text-foreground"
            >
              {t("nav.tours")}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  expandedSection === "tours" ? "rotate-180" : ""
                }`}
              />
            </button>
            {expandedSection === "tours" && (
              <div className="pb-4 pl-4">
                {DESTINATIONS.map((dest) => (
                  <Link
                    key={dest.slug}
                    href={`/tours/${dest.slug}`}
                    onClick={onClose}
                    className="block py-2 font-ui text-sm text-muted hover:text-brand-primary"
                  >
                    {dest.label}
                  </Link>
                ))}
                <Link
                  href="/tours"
                  onClick={onClose}
                  className="mt-2 block py-2 font-ui text-sm font-semibold text-brand-primary"
                >
                  {t("destinations.viewAll")} →
                </Link>
              </div>
            )}
          </div>

          {/* Tour Styles */}
          <div className="border-b border-border">
            <button
              onClick={() => toggle("styles")}
              className="flex w-full items-center justify-between py-4 font-ui text-sm font-semibold text-foreground"
            >
              {t("nav.tourStyles")}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  expandedSection === "styles" ? "rotate-180" : ""
                }`}
              />
            </button>
            {expandedSection === "styles" && (
              <div className="pb-4 pl-4">
                {TOUR_STYLES.map((style) => (
                  <Link
                    key={style.slug}
                    href={`/styles/${style.slug}`}
                    onClick={onClose}
                    className="block py-2 font-ui text-sm text-muted hover:text-brand-primary"
                  >
                    {style.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* About */}
          <div className="border-b border-border">
            <button
              onClick={() => toggle("about")}
              className="flex w-full items-center justify-between py-4 font-ui text-sm font-semibold text-foreground"
            >
              {t("nav.about")}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  expandedSection === "about" ? "rotate-180" : ""
                }`}
              />
            </button>
            {expandedSection === "about" && (
              <div className="pb-4 pl-4">
                <Link href="/about" onClick={onClose} className="block py-2 font-ui text-sm text-muted hover:text-brand-primary">
                  {t("about.aboutUs")}
                </Link>
                <Link href="/about/team" onClick={onClose} className="block py-2 font-ui text-sm text-muted hover:text-brand-primary">
                  {t("about.ourTeam")}
                </Link>
                <Link href="/about/registration" onClick={onClose} className="block py-2 font-ui text-sm text-muted hover:text-brand-primary">
                  {t("about.registration")}
                </Link>
                <Link href="/about/why-us" onClick={onClose} className="block py-2 font-ui text-sm text-muted hover:text-brand-primary">
                  {t("about.whyUs")}
                </Link>
                <Link href="/about/policy" onClick={onClose} className="block py-2 font-ui text-sm text-muted hover:text-brand-primary">
                  {t("about.policy")}
                </Link>
              </div>
            )}
          </div>

          {/* Simple Links */}
          <Link href="/b2b" onClick={onClose} className="block border-b border-border py-4 font-ui text-sm font-semibold text-foreground">
            {t("nav.b2b")}
          </Link>
          <Link href="/blog" onClick={onClose} className="block border-b border-border py-4 font-ui text-sm font-semibold text-foreground">
            {t("nav.blog")}
          </Link>
          <Link href="/contact" onClick={onClose} className="block border-b border-border py-4 font-ui text-sm font-semibold text-foreground">
            {t("nav.contact")}
          </Link>

          {/* Tailor-Made CTA */}
          <div className="mt-6">
            <Link
              href="/tailor-made"
              onClick={onClose}
              className="block w-full rounded-lg bg-brand-amber py-3 text-center font-ui text-sm font-bold text-brand-navy"
            >
              {t("nav.tailorMade")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
