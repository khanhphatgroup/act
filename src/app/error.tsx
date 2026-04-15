"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="text-center">
        <AlertTriangle className="mx-auto h-16 w-16 text-brand-amber" />
        <h1 className="mt-6 font-heading text-3xl font-bold text-foreground">
          Something Went Wrong
        </h1>
        <p className="mx-auto mt-4 max-w-md font-body text-muted">
          We apologize for the inconvenience. Please try again or return to the
          homepage. If the problem persists, contact us at{" "}
          <a
            href="mailto:info@asiacreativetravel.com"
            className="font-semibold text-brand-primary hover:underline"
          >
            info@asiacreativetravel.com
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={reset}
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-ui text-sm font-bold text-white transition-all hover:brightness-110"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg border-2 border-brand-primary px-6 py-3 font-ui text-sm font-bold text-brand-primary transition-all hover:bg-brand-primary hover:text-white"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
