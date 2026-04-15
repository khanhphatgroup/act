"use client";

import { useState } from "react";
import { Map, X, Download } from "lucide-react";

type TripMapProps = {
  tourTitle: string;
  routeSummary: string[];
  /** URL to a trip map image */
  mapImage?: string;
};

export function TripMap({ tourTitle, routeSummary, mapImage }: TripMapProps) {
  const [open, setOpen] = useState(false);

  // Use a placeholder map image if none provided
  const mapSrc =
    mapImage ||
    "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80";

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="group flex items-center gap-2 rounded-lg border border-brand-primary/30 bg-brand-mint px-4 py-2.5 font-ui text-sm font-semibold text-brand-primary transition-all hover:border-brand-primary hover:bg-brand-primary hover:text-white"
      >
        <Map className="h-4 w-4" />
        View Trip Map
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-xl font-bold text-brand-primary">
                  Trip Map
                </h3>
                <p className="font-ui text-sm text-muted">{tourTitle}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-muted hover:bg-brand-mint hover:text-brand-primary"
                aria-label="Close map"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Map Image */}
            <div className="overflow-hidden rounded-xl">
              <img
                src={mapSrc}
                alt={`Trip map for ${tourTitle}`}
                className="h-auto w-full"
              />
            </div>

            {/* Route Summary */}
            <div className="mt-4 rounded-xl bg-brand-mint p-4">
              <p className="mb-2 font-ui text-xs font-semibold uppercase tracking-wider text-brand-primary">
                Route
              </p>
              <p className="font-body text-sm text-foreground">
                {routeSummary.join(" → ")}
              </p>
            </div>

            <div className="mt-4 flex justify-end">
              <button className="flex items-center gap-2 rounded-lg bg-brand-primary px-4 py-2 font-ui text-sm font-bold text-white hover:bg-brand-secondary">
                <Download className="h-4 w-4" />
                Download Map PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
