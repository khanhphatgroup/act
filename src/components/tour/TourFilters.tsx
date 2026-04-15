"use client";

import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { TOUR_STYLES } from "@/lib/constants";

type TourFiltersProps = {
  showDestination?: boolean;
};

const DURATION_OPTIONS = [
  { label: "Any", value: "" },
  { label: "1–5 days", value: "1-5" },
  { label: "6–10 days", value: "6-10" },
  { label: "11–15 days", value: "11-15" },
  { label: "15+ days", value: "15+" },
];

export function TourFilters({ showDestination = false }: TourFiltersProps) {
  void showDestination;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeStyle = searchParams.get("style") || "";
  const activeDuration = searchParams.get("duration") || "";

  const hasFilters = activeStyle || activeDuration;

  const setFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const clearAll = () => {
    router.push(pathname);
  };

  return (
    <div className="mb-8 rounded-xl border border-border bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 text-brand-primary">
          <SlidersHorizontal className="h-4 w-4" />
          <span className="font-ui text-sm font-semibold">Filters</span>
        </div>

        {/* Style Filter */}
        <div className="flex flex-wrap gap-2">
          <select
            value={activeStyle}
            onChange={(e) => setFilter("style", e.target.value)}
            className="rounded-lg border border-border bg-white px-3 py-2 font-ui text-sm text-foreground focus:border-brand-primary focus:outline-none"
          >
            <option value="">All Styles</option>
            {TOUR_STYLES.map((style) => (
              <option key={style.slug} value={style.slug}>
                {style.label}
              </option>
            ))}
          </select>

          {/* Duration Filter */}
          <select
            value={activeDuration}
            onChange={(e) => setFilter("duration", e.target.value)}
            className="rounded-lg border border-border bg-white px-3 py-2 font-ui text-sm text-foreground focus:border-brand-primary focus:outline-none"
          >
            <option value="">Any Duration</option>
            {DURATION_OPTIONS.filter((d) => d.value).map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear */}
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 rounded-lg bg-brand-mint px-3 py-2 font-ui text-xs font-medium text-brand-primary hover:bg-brand-primary hover:text-white"
          >
            <X className="h-3 w-3" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
