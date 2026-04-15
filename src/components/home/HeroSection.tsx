import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-primary">
      {/* Background image overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1528127269322-539801943592?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-brand-primary/60" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
        <p className="mb-4 font-ui text-sm font-semibold uppercase tracking-[0.2em] text-brand-amber">
          Southeast Asia DMC
        </p>
        <h1 className="font-heading text-5xl font-bold leading-tight sm:text-6xl lg:text-hero">
          {t("tagline")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl font-body text-lg leading-relaxed text-white/80 sm:text-xl">
          {t("subtitle")}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/tours"
            className="w-full rounded-lg bg-brand-amber px-8 py-4 font-ui text-base font-bold text-brand-navy transition-all hover:brightness-110 sm:w-auto"
          >
            {t("exploreTours")}
          </Link>
          <Link
            href="/b2b"
            className="w-full rounded-lg border-2 border-white/30 px-8 py-4 font-ui text-base font-medium text-white transition-all hover:border-white hover:bg-white/10 sm:w-auto"
          >
            {t("partnerWithUs")}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 pt-2">
          <div className="h-2 w-1 animate-bounce rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  );
}
