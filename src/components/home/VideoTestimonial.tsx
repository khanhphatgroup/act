"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Play, X } from "lucide-react";

export function VideoTestimonial() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-brand-navy py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Text */}
          <div>
            <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
              Traveler Stories
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              See What Our Happy Explorers Have to Say
            </h2>
            <p className="mt-4 font-body text-lg leading-relaxed text-white/60">
              Nothing speaks louder than the stories of our travelers. Watch real
              testimonials from guests who experienced the magic of Southeast
              Asia with us.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-brand-amber">
                  500+
                </p>
                <p className="font-ui text-xs text-white/50">Happy Travelers</p>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-brand-amber">
                  5.0
                </p>
                <p className="font-ui text-xs text-white/50">Google Rating</p>
              </div>
              <div className="h-10 w-px bg-white/20" />
              <div className="text-center">
                <p className="font-heading text-3xl font-bold text-brand-amber">
                  98%
                </p>
                <p className="font-ui text-xs text-white/50">Would Recommend</p>
              </div>
            </div>
          </div>

          {/* Right: Video Thumbnail */}
          <div className="relative">
            <div className="relative aspect-video overflow-hidden rounded-2xl shadow-2xl">
              {playing ? (
                <>
                  <iframe
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0"
                    title="Traveler testimonial video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                  <button
                    onClick={() => setPlaying(false)}
                    className="absolute right-3 top-3 z-10 rounded-full bg-black/50 p-1.5 text-white hover:bg-black/70"
                    aria-label="Close video"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setPlaying(true)}
                  className="group relative h-full w-full"
                  aria-label="Play testimonial video"
                >
                  <img
                    src="https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80"
                    alt="Video thumbnail — happy travelers in Vietnam"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg transition-transform group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play className="ml-1 h-7 w-7 fill-brand-primary text-brand-primary sm:h-8 sm:w-8" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-ui text-sm font-bold text-white">
                      Watch: Our travelers share their experience
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
