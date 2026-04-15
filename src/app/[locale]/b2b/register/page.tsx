"use client";

import { useActionState } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { submitPartner } from "@/app/actions/forms";
import { Send, CheckCircle, Building2 } from "lucide-react";

export default function B2BRegisterPage() {
  const [state, formAction, isPending] = useActionState(submitPartner, {
    success: false,
    message: "",
  });

  return (
    <>
      <section className="bg-brand-navy pb-10 pt-32">
        <Container>
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            B2B Partnership
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white">
            Partner Registration
          </h1>
          <p className="mt-3 max-w-2xl font-body text-white/60">
            Complete the form below and our B2B team will review your
            application within 48 hours.
          </p>
        </Container>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs
          items={[
            { label: "B2B Partners", href: "/b2b" },
            { label: "Register", href: "/b2b/register" },
          ]}
        />
      </Container>

      <Container className="pb-20">
        <div className="mx-auto max-w-2xl">
          {state.success ? (
            <div className="rounded-2xl bg-green-50 p-12 text-center">
              <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
              <h3 className="mt-6 font-heading text-2xl font-bold text-green-700">
                Application Received!
              </h3>
              <p className="mt-3 font-body text-muted">{state.message}</p>
            </div>
          ) : (
            <form
              action={formAction}
              className="rounded-2xl border border-border bg-white p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="h-6 w-6 text-brand-primary" />
                <h2 className="font-heading text-xl font-bold text-brand-primary">
                  Company Information
                </h2>
              </div>

              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="companyName" className="font-ui text-sm font-medium text-foreground">
                      Company Name *
                    </label>
                    <input id="companyName" name="companyName" type="text" required
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="companyType" className="font-ui text-sm font-medium text-foreground">
                      Company Type
                    </label>
                    <select id="companyType" name="companyType"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none">
                      <option value="">Select type</option>
                      <option value="travel-agent">Travel Agent</option>
                      <option value="tour-operator">Tour Operator</option>
                      <option value="online-travel">Online Travel Agency (OTA)</option>
                      <option value="mice">MICE / Event Planner</option>
                      <option value="wholesale">Wholesale Operator</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contactName" className="font-ui text-sm font-medium text-foreground">
                      Contact Person *
                    </label>
                    <input id="contactName" name="contactName" type="text" required
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="position" className="font-ui text-sm font-medium text-foreground">
                      Position / Title
                    </label>
                    <input id="position" name="position" type="text"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="font-ui text-sm font-medium text-foreground">
                      Business Email *
                    </label>
                    <input id="email" name="email" type="email" required
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-ui text-sm font-medium text-foreground">
                      Phone / WhatsApp
                    </label>
                    <input id="phone" name="phone" type="tel"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="country" className="font-ui text-sm font-medium text-foreground">
                      Country
                    </label>
                    <input id="country" name="country" type="text"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="website" className="font-ui text-sm font-medium text-foreground">
                      Website
                    </label>
                    <input id="website" name="website" type="url" placeholder="https://"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                </div>

                <div>
                  <label htmlFor="destinations" className="font-ui text-sm font-medium text-foreground">
                    Destinations of Interest
                  </label>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {["Vietnam", "Cambodia", "Laos", "Multi-Country / Indochina"].map((d) => (
                      <label key={d} className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 font-body text-sm has-[:checked]:border-brand-primary has-[:checked]:bg-brand-mint cursor-pointer">
                        <input type="checkbox" name="destinations" value={d} className="accent-brand-primary" />
                        {d}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="font-ui text-sm font-medium text-foreground">
                    Additional Information
                  </label>
                  <textarea id="message" name="message" rows={4}
                    placeholder="Tell us about your business, volume expectations, or any questions..."
                    className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                </div>

                {state.message && !state.success && (
                  <p className="font-ui text-sm text-red-600">{state.message}</p>
                )}

                <button type="submit" disabled={isPending}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-amber py-4 font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110 disabled:opacity-50">
                  <Send className="h-4 w-4" />
                  {isPending ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          )}
        </div>
      </Container>
    </>
  );
}
