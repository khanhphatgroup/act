import type { Metadata } from "next";
import { SITE_CONFIG } from "./constants";

const BASE_URL = SITE_CONFIG.url;

type SEOParams = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
};

/**
 * Generate consistent metadata for any page.
 * Includes OpenGraph, Twitter Card, canonical URL, and hreflang alternates.
 */
export function generatePageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  noIndex = false,
}: SEOParams): Metadata {
  const url = `${BASE_URL}${path}`;
  const ogImage = image || `${BASE_URL}/images/og-default.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${BASE_URL}${path}`,
        vi: `${BASE_URL}/vi${path}`,
        zh: `${BASE_URL}/zh${path}`,
      },
    },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url,
      type,
      siteName: SITE_CONFIG.name,
      locale: "en",
      alternateLocale: ["vi", "zh"],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime && { publishedTime }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [ogImage],
    },
    ...(noIndex && {
      robots: { index: false, follow: false },
    }),
  };
}
