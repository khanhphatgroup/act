import type { Metadata } from "next";
import { cormorantGaramond, inter, dmSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Asia Creative Travel DMC — Crafted for the Curious",
    template: "%s | Asia Creative Travel DMC",
  },
  description:
    "Southeast Asia's leading DMC. Tailored tours through Vietnam, Cambodia & Laos — crafted by local experts.",
  metadataBase: new URL("https://asiacreativetravel.com"),
  openGraph: {
    type: "website",
    siteName: "Asia Creative Travel DMC",
    locale: "en",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning>
      <body
        className={`${cormorantGaramond.variable} ${inter.variable} ${dmSans.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
