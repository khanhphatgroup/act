"use client";

import { useActionState } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { submitInquiry } from "@/app/actions/forms";
import { SITE_CONFIG } from "@/lib/constants";
import { MapPin, Mail, Phone, PhoneCall, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(submitInquiry, {
    success: false,
    message: "",
  });

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[35vh] items-end overflow-hidden bg-brand-primary">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1557750255-c76072572add?w=1600&q=80)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/40 to-brand-primary/20" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-32 sm:px-6 lg:px-8">
          <p className="font-ui text-sm font-semibold uppercase tracking-[0.15em] text-brand-amber">
            We&apos;d Love to Hear From You
          </p>
          <h1 className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl font-body text-lg text-white/70">
            Have a question, need a quote, or ready to start planning? Reach out
            and our team will respond within 24 hours.
          </p>
        </div>
      </section>

      <Container as="section" className="py-6">
        <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
      </Container>

      <Container className="pb-20">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-2xl font-bold text-brand-primary">
              Send Us a Message
            </h2>
            <p className="mt-2 font-body text-sm text-muted">
              Fill out the form below and we&apos;ll get back to you as soon as
              possible.
            </p>

            {state.success ? (
              <div className="mt-8 rounded-xl bg-green-50 p-8 text-center">
                <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
                <h3 className="mt-4 font-heading text-xl font-bold text-green-700">
                  Message Sent!
                </h3>
                <p className="mt-2 font-body text-sm text-green-600">
                  {state.message}
                </p>
              </div>
            ) : (
              <form action={formAction} className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="font-ui text-sm font-medium text-foreground">
                      Full Name *
                    </label>
                    <input id="name" name="name" type="text" required placeholder="Your full name"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                  <div>
                    <label htmlFor="email" className="font-ui text-sm font-medium text-foreground">
                      Email Address *
                    </label>
                    <input id="email" name="email" type="email" required placeholder="you@example.com"
                      className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="font-ui text-sm font-medium text-foreground">
                    Phone / WhatsApp
                  </label>
                  <input id="phone" name="phone" type="tel" placeholder="+1 234 567 890"
                    className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                </div>

                <div>
                  <label htmlFor="subject" className="font-ui text-sm font-medium text-foreground">
                    Subject
                  </label>
                  <select id="subject" name="subject"
                    className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm text-foreground focus:border-brand-primary focus:outline-none">
                    <option value="">Select a topic</option>
                    <option value="general">General Inquiry</option>
                    <option value="booking">Booking Question</option>
                    <option value="tailor-made">Tailor-Made Tour Request</option>
                    <option value="b2b">B2B Partnership</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="font-ui text-sm font-medium text-foreground">
                    Message *
                  </label>
                  <textarea id="message" name="message" required rows={5}
                    placeholder="Tell us how we can help you..."
                    className="mt-1 w-full rounded-lg border border-border px-4 py-3 font-body text-sm focus:border-brand-primary focus:outline-none" />
                </div>

                {state.message && !state.success && (
                  <p className="font-ui text-sm text-red-600">{state.message}</p>
                )}

                <button type="submit" disabled={isPending}
                  className="flex items-center gap-2 rounded-lg bg-brand-amber px-8 py-3 font-ui text-sm font-bold text-brand-navy transition-all hover:brightness-110 disabled:opacity-50">
                  <Send className="h-4 w-4" />
                  {isPending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              {/* General Contact */}
              <div className="rounded-2xl border border-border bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-brand-primary">
                  Quick Contact
                </h3>
                <ul className="mt-4 space-y-4">
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-brand-amber" />
                    <a href={`mailto:${SITE_CONFIG.email}`}
                      className="font-body text-sm text-foreground hover:text-brand-primary">
                      {SITE_CONFIG.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-brand-amber" />
                    <a href="tel:+842473039886"
                      className="font-body text-sm text-foreground hover:text-brand-primary">
                      {SITE_CONFIG.phone}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <PhoneCall className="h-5 w-5 text-brand-amber" />
                    <a href="https://wa.me/84916060756" target="_blank" rel="noopener noreferrer"
                      className="font-body text-sm text-foreground hover:text-brand-primary">
                      {SITE_CONFIG.hotline} (WhatsApp, Viber)
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-brand-amber" />
                    <span className="font-body text-sm text-muted">
                      Mon — Fri: 8:00 AM — 6:00 PM (ICT)
                    </span>
                  </li>
                </ul>
              </div>

              {/* Office Locations */}
              {SITE_CONFIG.offices.map((office) => (
                <div key={office.city} className="rounded-2xl border border-border bg-white p-6">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-brand-primary" />
                    <div>
                      <h3 className="font-heading text-base font-semibold text-foreground">
                        {office.city}, {office.country}
                      </h3>
                      <p className="font-ui text-xs uppercase text-brand-amber">
                        {office.type}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 font-body text-sm text-muted">{office.address}</p>
                  <div className="mt-2 space-y-1">
                    <p className="font-ui text-sm text-foreground">{office.phone}</p>
                    <p className="font-ui text-sm text-brand-primary">{office.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
