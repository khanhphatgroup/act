import { Link } from "@/i18n/navigation";
import { Card, CardContent } from "@/components/ui/Card";
import { Clock, MapPin, Users, Award } from "lucide-react";

const TRIP_TYPE_LABELS: Record<string, string> = {
  private: "Private Tour",
  group: "Group Tour",
  "luxury-private": "Luxury Private Tour",
};

type TourCardProps = {
  slug: string;
  destinationSlug: string;
  title: string;
  tourCode?: string;
  tripType?: string;
  duration: number;
  routeSummary?: string[];
  styleName?: string;
  destinationName?: string;
  image?: string;
  bestSelling?: boolean;
};

export function TourCard({
  slug,
  destinationSlug,
  title,
  tourCode,
  tripType = "private",
  duration,
  routeSummary,
  styleName,
  destinationName,
  image,
  bestSelling,
}: TourCardProps) {
  return (
    <Link
      href={`/tours/${destinationSlug}/${slug}`}
      className="group block"
    >
      <Card>
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-brand-mint">
              <MapPin className="h-12 w-12 text-brand-primary/30" />
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {bestSelling && (
              <span className="flex items-center gap-1 rounded-full bg-brand-amber px-3 py-1 font-ui text-xs font-bold text-brand-navy">
                <Award className="h-3 w-3" />
                Best Selling
              </span>
            )}
            {styleName && !bestSelling && (
              <span className="rounded-full bg-brand-primary/90 px-3 py-1 font-ui text-xs font-medium text-white">
                {styleName}
              </span>
            )}
          </div>
        </div>

        <CardContent className="p-5">
          {/* Tour code & destination */}
          <div className="flex items-center gap-2 text-xs">
            {tourCode && (
              <span className="rounded bg-brand-mint px-2 py-0.5 font-ui font-semibold text-brand-primary">
                {tourCode}
              </span>
            )}
            {destinationName && (
              <span className="font-ui font-medium text-brand-amber">
                {destinationName}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-brand-primary">
            {title}
          </h3>

          {/* Meta: trip type & duration */}
          <div className="mt-3 flex flex-wrap items-center gap-3 text-muted">
            <span className="flex items-center gap-1 font-ui text-xs">
              <Users className="h-3.5 w-3.5" />
              {TRIP_TYPE_LABELS[tripType] || "Private Tour"}
            </span>
            <span className="flex items-center gap-1 font-ui text-xs">
              <Clock className="h-3.5 w-3.5" />
              {duration} days
            </span>
          </div>

          {/* Route summary */}
          {routeSummary && routeSummary.length > 0 && (
            <div className="mt-3 border-t border-border pt-3">
              <p className="font-body text-xs leading-relaxed text-muted line-clamp-2">
                <MapPin className="mr-1 inline h-3 w-3 text-brand-terracotta" />
                {routeSummary.join(" → ")}
              </p>
            </div>
          )}

          {/* CTA */}
          <div className="mt-4">
            <span className="font-ui text-sm font-semibold text-brand-primary group-hover:underline">
              View Details →
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
