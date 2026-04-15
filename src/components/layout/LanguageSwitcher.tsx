"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { Globe } from "lucide-react";

const LOCALES = [
  { code: "en", label: "EN" },
  { code: "vi", label: "VI" },
  { code: "zh", label: "中文" },
] as const;

type Props = {
  scrolled?: boolean;
};

export function LanguageSwitcher({ scrolled = true }: Props) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1">
      <Globe
        className={`h-4 w-4 ${scrolled ? "text-muted" : "text-white/70"}`}
      />
      {LOCALES.map((loc) => (
        <button
          key={loc.code}
          onClick={() => handleChange(loc.code)}
          className={`rounded px-2 py-1 font-ui text-xs font-medium transition-colors ${
            locale === loc.code
              ? scrolled
                ? "bg-brand-primary text-white"
                : "bg-white/20 text-white"
              : scrolled
                ? "text-muted hover:text-foreground"
                : "text-white/60 hover:text-white"
          }`}
        >
          {loc.label}
        </button>
      ))}
    </div>
  );
}
