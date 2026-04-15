"use client";

import { useState } from "react";
import { Heading } from "@/components/ui/Heading";
import { Container } from "@/components/ui/Container";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sarah Thompson",
    country: "United Kingdom",
    quote:
      "The Sapa trekking trip was beyond anything I imagined. Our guide knew every village by name. It felt less like a tour and more like being welcomed into someone's home.",
    rating: 5,
    tour: "Sapa Trekking & Homestay Adventure",
  },
  {
    name: "Rajesh Patel",
    country: "India",
    quote:
      "As a travel agent, I've worked with many DMCs. Asia Creative Travel stands out for their quick responses, competitive rates, and zero issues on the ground. My clients always come back happy.",
    rating: 5,
    tour: "B2B Partner",
  },
  {
    name: "Chen Wei",
    country: "China",
    quote:
      "Our Ha Long Bay cruise was magical. The crew, the food, the sunset — everything was perfect. Asia Creative Travel made our honeymoon unforgettable.",
    rating: 5,
    tour: "Ha Long Bay 3-Day Luxury Cruise",
  },
  {
    name: "Anna Mueller",
    country: "Germany",
    quote:
      "12 days across Vietnam and Cambodia — every detail was taken care of. The local guides were knowledgeable and passionate. I've recommended ACT to all my friends.",
    rating: 5,
    tour: "Vietnam & Cambodia Highlights",
  },
];

export function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? TESTIMONIALS.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === TESTIMONIALS.length - 1 ? 0 : c + 1));

  const testimonial = TESTIMONIALS[current];

  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-12">
          <Heading as="h2">What Our Travelers Say</Heading>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="relative rounded-2xl bg-brand-mint p-8 sm:p-12">
            <Quote className="absolute top-6 left-6 h-10 w-10 text-brand-primary/10" />

            <div className="relative">
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-brand-amber text-brand-amber"
                  />
                ))}
              </div>

              <blockquote className="text-center font-body text-lg leading-relaxed text-foreground sm:text-xl">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="mt-6 text-center">
                <p className="font-ui text-sm font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="font-ui text-xs text-muted">
                  {testimonial.country} — {testimonial.tour}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-muted transition-colors hover:border-brand-primary hover:text-brand-primary"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === current
                        ? "w-6 bg-brand-primary"
                        : "w-2 bg-brand-primary/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-muted transition-colors hover:border-brand-primary hover:text-brand-primary"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
