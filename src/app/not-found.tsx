import Link from "next/link";
import { MapPin, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4">
      <div className="text-center">
        <MapPin className="mx-auto h-16 w-16 text-brand-primary/30" />
        <h1 className="mt-6 font-heading text-6xl font-bold text-brand-primary">
          404
        </h1>
        <h2 className="mt-2 font-heading text-2xl font-semibold text-foreground">
          Page Not Found
        </h2>
        <p className="mx-auto mt-4 max-w-md font-body text-muted">
          Looks like this page has wandered off the beaten path. Let us help you
          find your way back to an amazing journey.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg bg-brand-primary px-6 py-3 font-ui text-sm font-bold text-white transition-all hover:brightness-110"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/tours"
            className="flex items-center gap-2 rounded-lg border-2 border-brand-primary px-6 py-3 font-ui text-sm font-bold text-brand-primary transition-all hover:bg-brand-primary hover:text-white"
          >
            <Search className="h-4 w-4" />
            Browse Tours
          </Link>
        </div>
      </div>
    </div>
  );
}
