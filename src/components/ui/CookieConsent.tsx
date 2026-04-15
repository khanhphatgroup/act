"use client";

import { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Small delay so it doesn't flash on load
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-white p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md sm:rounded-2xl sm:border sm:p-6">
      <div className="flex items-start gap-3">
        <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber" />
        <div className="flex-1">
          <p className="font-ui text-sm font-semibold text-foreground">
            We value your privacy
          </p>
          <p className="mt-1 font-body text-xs leading-relaxed text-muted">
            We use cookies to enhance your browsing experience, analyze site
            traffic, and personalize content. You can manage your preferences at
            any time.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={accept}
              className="rounded-lg bg-brand-primary px-4 py-2 font-ui text-xs font-bold text-white transition-colors hover:bg-brand-secondary"
            >
              Accept All
            </button>
            <button
              onClick={decline}
              className="rounded-lg border border-border px-4 py-2 font-ui text-xs font-bold text-muted transition-colors hover:border-brand-primary hover:text-brand-primary"
            >
              Essential Only
            </button>
          </div>
        </div>
        <button
          onClick={decline}
          className="shrink-0 text-muted hover:text-foreground"
          aria-label="Close cookie consent"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
