"use client";

import { useActionState, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { submitTailorMade } from "@/app/actions/forms";
import { DESTINATIONS, TOUR_STYLES } from "@/lib/constants";
import {
  MapPin,
  Calendar,
  Users,
  Sparkles,
  Send,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

const STEPS = [
  { icon: MapPin, label: "Destination" },
  { icon: Calendar, label: "Travel Details" },
  { icon: Users, label: "Your Info" },
];

export default function TailorMadePage() {
  const [step, setStep] = useState(0);
  const [state, formAction, isPending] = useActionState(submitTailorMade, {
    success: false,
    message: "",
  });

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[40vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            Your Dream, Our Expertise
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Design Your Perfect Trip
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Tell us your travel wishes and our local experts will craft a
            personalized itinerary just for you — completely free, no obligation.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Tailor-Made", href: "/tailor-made" }]} />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-3xl">
          {/* How it Works */}
          <div className="mb-12 rounded-2xl bg-brand-mint p-8">
            <h2 className="text-center font-heading text-xl font-bold text-brand-primary">
              How It Works
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {[
                {
                  step: "1",
                  title: "Share Your Wishes",
                  desc: "Tell us your destination, dates, budget, and interests.",
                },
                {
                  step: "2",
                  title: "We Design",
                  desc: "Our experts craft a personalized itinerary within 24 hours.",
                },
                {
                  step: "3",
                  title: "Refine & Book",
                  desc: "Review, tweak, and confirm. We handle every detail.",
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary font-ui text-sm font-bold text-white">
                    {item.step}
                  </div>
                  <h3 className="mt-3 font-heading text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-body text-xs text-muted">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {state.success ? (
            <div className="rounded-2xl bg-green-50 p-12 text-center">
              <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
              <h3 className="mt-6 font-heading text-2xl font-bold text-green-700">
                Request Received!
              </h3>
              <p className="mt-3 font-body text-muted">{state.message}</p>
            </div>
          ) : (
            <>
              {/* Step Indicator */}
              <div className="mb-8 flex items-center justify-center gap-2">
                {STEPS.map((s, i) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <div
                      className={`flex items-center gap-2 rounded-full px-4 py-2 font-ui text-xs font-semibold transition-colors ${
                        i === step
                          ? "bg-brand-primary text-white"
                          : i < step
                            ? "bg-brand-amber text-brand-navy"
                            : "bg-gray-100 text-muted"
                      }`}
                    >
                      <s.icon className="h-4 w-4" />
                      {s.label}
                    </div>
                    {i < STEPS.length - 1 && (
                      <ChevronRight className="h-4 w-4 text-muted" />
                    )}
                  </div>
                ))}
              </div>

              {/* Form */}
              <form
                action={formAction}
                className="rounded-2xl border border-border bg-white p-8"
              >
                {/* Step 1: Destination */}
                <div className={step === 0 ? "block" : "hidden"}>
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-brand-primary">
                    <MapPin className="h-5 w-5" />
                    Where Would You Like to Go?
                  </h2>
                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="font-ui text-sm font-medium text-foreground">
                        Destination *
                      </label>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {DESTINATIONS.map((dest) => (
                          <label
                            key={dest.slug}
                            className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:border-brand-primary hover:bg-brand-mint has-[:checked]:border-brand-primary has-[:checked]:bg-brand-mint"
                          >
                            <input
                              type="radio"
                              name="destination"
                              value={dest.slug}
                              className="accent-brand-primary"
                              required
                            />
                            <span className="font-body text-sm">
                              {dest.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="font-ui text-sm font-medium text-foreground">
                        Travel Style (optional)
                      </label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {TOUR_STYLES.map((style) => (
                          <label
                            key={style.slug}
                            className="flex cursor-pointer items-center gap-2 rounded-full border border-border px-4 py-2 font-ui text-xs transition-colors hover:border-brand-primary has-[:checked]:border-brand-primary has-[:checked]:bg-brand-mint has-[:checked]:text-brand-primary"
                          >
                            <input
                              type="checkbox"
                              name="styles"
                              value={style.slug}
                              className="sr-only"
                            />
                            <Sparkles className="h-3 w-3" />
                            {style.label}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 2: Travel Details */}
                <div className={step === 1 ? "block" : "hidden"}>
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-brand-primary">
                    <Calendar className="h-5 w-5" />
                    Travel Details
                  </h2>
                  <div className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="travelDate"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Approximate Travel Date
                        </label>
                        <input
                          id="travelDate"
                          name="travelDate"
                          type="text"
                          placeholder="e.g. March 2026"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="duration"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Trip Duration
                        </label>
                        <select
                          id="duration"
                          name="duration"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        >
                          <option value="">Select duration</option>
                          <option value="3-5">3–5 days</option>
                          <option value="6-10">6–10 days</option>
                          <option value="11-15">11–15 days</option>
                          <option value="16-21">16–21 days</option>
                          <option value="21+">21+ days</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="travelers"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Number of Travelers
                        </label>
                        <input
                          id="travelers"
                          name="travelers"
                          type="number"
                          min="1"
                          placeholder="2"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="budget"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Budget per Person (USD)
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        >
                          <option value="">Select budget range</option>
                          <option value="under-500">Under $500</option>
                          <option value="500-1000">$500 — $1,000</option>
                          <option value="1000-2000">$1,000 — $2,000</option>
                          <option value="2000-5000">$2,000 — $5,000</option>
                          <option value="5000+">$5,000+</option>
                        </select>
                      </div>
                    </div>

                    {/* Budget Priority — inspired by customasiatravel.com */}
                    <div>
                      <label className="font-ui text-sm font-medium text-foreground">
                        Budget Priority
                      </label>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:border-brand-primary hover:bg-brand-mint has-[:checked]:border-brand-primary has-[:checked]:bg-brand-mint">
                          <input
                            type="radio"
                            name="budgetPriority"
                            value="keep-to-budget"
                            className="accent-brand-primary"
                          />
                          <div>
                            <span className="font-ui text-sm font-medium text-foreground">
                              Keep to budget
                            </span>
                            <p className="font-body text-xs text-muted">
                              Stay within my specified range
                            </p>
                          </div>
                        </label>
                        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border p-3 transition-colors hover:border-brand-primary hover:bg-brand-mint has-[:checked]:border-brand-primary has-[:checked]:bg-brand-mint">
                          <input
                            type="radio"
                            name="budgetPriority"
                            value="flexible"
                            className="accent-brand-primary"
                          />
                          <div>
                            <span className="font-ui text-sm font-medium text-foreground">
                              Flexible for the right trip
                            </span>
                            <p className="font-body text-xs text-muted">
                              Happy to increase for quality
                            </p>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="interests"
                        className="font-ui text-sm font-medium text-foreground"
                      >
                        Special Interests or Requests
                      </label>
                      <textarea
                        id="interests"
                        name="interests"
                        rows={4}
                        placeholder="Tell us about your interests, must-visit places, dietary needs, mobility considerations, or any special occasion..."
                        className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 3: Personal Info */}
                <div className={step === 2 ? "block" : "hidden"}>
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-brand-primary">
                    <Users className="h-5 w-5" />
                    Your Information
                  </h2>
                  <div className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your full name"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="tm-phone"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="tm-phone"
                          name="phone"
                          type="tel"
                          placeholder="+1 234 567 890"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="country"
                          className="font-ui text-sm font-medium text-foreground"
                        >
                          Country of Residence
                        </label>
                        <input
                          id="country"
                          name="country"
                          type="text"
                          placeholder="e.g. United States"
                          className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="howFound"
                        className="font-ui text-sm font-medium text-foreground"
                      >
                        How did you find us?
                      </label>
                      <select
                        id="howFound"
                        name="howFound"
                        className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none"
                      >
                        <option value="">Select an option</option>
                        <option value="google">Google Search</option>
                        <option value="social">Social Media</option>
                        <option value="referral">Friend / Referral</option>
                        <option value="tripadvisor">TripAdvisor</option>
                        <option value="travel-agent">Travel Agent</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Error message */}
                {state.message && !state.success && (
                  <p className="mt-4 font-ui text-sm text-red-600">
                    {state.message}
                  </p>
                )}

                {/* Navigation Buttons */}
                <div className="mt-8 flex items-center justify-between">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-ui text-sm font-medium text-foreground transition-all hover:bg-gray-50"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < STEPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step + 1)}
                      className="flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-ui text-sm font-bold text-white transition-all hover:brightness-110"
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isPending}
                      className="flex items-center gap-2 rounded-lg bg-brand-amber px-8 py-3 font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110 disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                      {isPending ? "Submitting..." : "Submit Request"}
                    </button>
                  )}
                </div>

                {/* Trust Message */}
                <div className="mt-6 rounded-lg bg-brand-mint p-4 text-center">
                  <p className="font-ui text-xs text-muted">
                    This inquiry is completely <strong className="text-brand-primary">FREE</strong>. No credit card required. No obligation whatsoever.
                    <br />
                    Prefer to chat? WhatsApp us at{" "}
                    <a href="https://wa.me/84916060756" className="font-semibold text-brand-primary hover:underline">
                      +(84) 916 060 756
                    </a>
                  </p>
                </div>
              </form>
            </>
          )}
        </div>
      </Container>
    </>
  );
}
