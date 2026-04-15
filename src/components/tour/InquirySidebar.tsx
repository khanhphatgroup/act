"use client";

import { useActionState } from "react";
import { submitInquiry } from "@/app/actions/forms";
import { Send, CheckCircle, Shield, Clock, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

type InquirySidebarProps = {
  tourTitle?: string;
  tourCode?: string;
  /** Optional "pricing idea" — shown as a starting reference */
  pricingIdea?: string;
};

const BUDGET_OPTIONS = [
  { label: "US $100–150 / person / day", value: "100-150" },
  { label: "US $150–200 / person / day", value: "150-200" },
  { label: "US $200–300 / person / day", value: "200-300" },
  { label: "US $300+ / person / day", value: "300+" },
  { label: "Not sure yet", value: "unsure" },
];

export function InquirySidebar({
  tourTitle,
  tourCode,
  pricingIdea,
}: InquirySidebarProps) {
  const [state, formAction, isPending] = useActionState(submitInquiry, {
    success: false,
    message: "",
  });

  if (state.success) {
    return (
      <div className="rounded-2xl border border-border bg-white p-6 shadow-lg">
        <div className="text-center">
          <CheckCircle className="mx-auto h-12 w-12 text-success" />
          <h3 className="mt-3 font-heading text-xl font-bold text-brand-primary">
            Request Sent!
          </h3>
          <p className="mt-2 font-body text-sm text-muted">
            Thank you for your inquiry. Our travel expert will respond within
            24 hours with a personalized quote.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pricing Idea */}
      {pricingIdea && (
        <div className="rounded-2xl border border-brand-amber/30 bg-brand-sand p-5 text-center">
          <p className="font-ui text-xs font-semibold uppercase tracking-wider text-brand-amber">
            Pricing Idea
          </p>
          <p className="mt-1 font-heading text-3xl font-bold text-brand-navy">
            {pricingIdea}
          </p>
          <p className="mt-1 font-ui text-xs text-muted">
            per person (based on 2 travelers)
          </p>
        </div>
      )}

      {/* Inquiry Form */}
      <div className="rounded-2xl border border-border bg-white p-6 shadow-lg">
        <h3 className="mb-1 font-heading text-xl font-bold text-brand-primary">
          Request a Free Quote
        </h3>
        <p className="mb-5 font-body text-xs text-muted">
          No obligation. No credit card required.
        </p>

        <form action={formAction} className="space-y-3">
          {tourTitle && (
            <input type="hidden" name="tourTitle" value={tourTitle} />
          )}
          {tourCode && (
            <input type="hidden" name="tourCode" value={tourCode} />
          )}

          <input
            name="name"
            type="text"
            placeholder="Your Full Name *"
            required
            className="w-full rounded-lg border border-border px-4 py-2.5 font-body text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address *"
            required
            className="w-full rounded-lg border border-border px-4 py-2.5 font-body text-sm focus:border-brand-primary focus:outline-none"
          />
          <input
            name="phone"
            type="tel"
            placeholder="Phone (with country code)"
            className="w-full rounded-lg border border-border px-4 py-2.5 font-body text-sm focus:border-brand-primary focus:outline-none"
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              name="travelers"
              className="rounded-lg border border-border px-3 py-2.5 font-ui text-sm text-foreground focus:border-brand-primary focus:outline-none"
            >
              <option value="">Travelers</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                <option key={n} value={n}>
                  {n} {Number(n) === 1 ? "person" : "people"}
                </option>
              ))}
            </select>
            <input
              name="travelDate"
              type="text"
              placeholder="Travel Date"
              onFocus={(e) => (e.target.type = "date")}
              className="rounded-lg border border-border px-3 py-2.5 font-ui text-sm text-foreground focus:border-brand-primary focus:outline-none"
            />
          </div>

          <select
            name="budget"
            className="w-full rounded-lg border border-border px-3 py-2.5 font-ui text-sm text-foreground focus:border-brand-primary focus:outline-none"
          >
            <option value="">Budget per person per day</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <textarea
            name="message"
            placeholder="Special requests or questions..."
            rows={3}
            className="w-full rounded-lg border border-border px-4 py-2.5 font-body text-sm focus:border-brand-primary focus:outline-none"
          />

          <button
            type="submit"
            disabled={isPending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-amber py-3 font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {isPending ? "Sending..." : "Send Request"}
          </button>
        </form>

        {state.message && !state.success && (
          <p className="mt-3 font-ui text-xs text-error">{state.message}</p>
        )}

        <p className="mt-3 text-center font-ui text-[11px] text-muted">
          Free service! No credit card requested.
        </p>
      </div>

      {/* Trust Signals */}
      <div className="rounded-2xl border border-border bg-brand-mint p-5">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="font-ui text-xs font-bold text-foreground">
                Licensed DMC
              </p>
              <p className="font-ui text-[11px] text-muted">
                International Tour Operator License
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="font-ui text-xs font-bold text-foreground">
                Fast Response
              </p>
              <p className="font-ui text-[11px] text-muted">
                Reply within 12 hours guaranteed
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 shrink-0 text-brand-primary" />
            <div>
              <p className="font-ui text-xs font-bold text-foreground">
                24/7 Support
              </p>
              <p className="font-ui text-[11px] text-muted">
                WhatsApp: {SITE_CONFIG.hotline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
