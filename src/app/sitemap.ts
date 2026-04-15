import type { MetadataRoute } from "next";
import { SITE_CONFIG, DESTINATIONS, TOUR_STYLES } from "@/lib/constants";
import { SAMPLE_TOURS } from "@/lib/sample-data";

const BASE_URL = SITE_CONFIG.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          en: `${BASE_URL}`,
          vi: `${BASE_URL}/vi`,
          zh: `${BASE_URL}/zh`,
        },
      },
    },
    {
      url: `${BASE_URL}/tours`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/tours`,
          vi: `${BASE_URL}/vi/tours`,
          zh: `${BASE_URL}/zh/tours`,
        },
      },
    },
    {
      url: `${BASE_URL}/tailor-made`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${BASE_URL}/tailor-made`,
          vi: `${BASE_URL}/vi/tailor-made`,
          zh: `${BASE_URL}/zh/tailor-made`,
        },
      },
    },
    {
      url: `${BASE_URL}/b2b`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${BASE_URL}/b2b`,
          vi: `${BASE_URL}/vi/b2b`,
          zh: `${BASE_URL}/zh/b2b`,
        },
      },
    },
    {
      url: `${BASE_URL}/b2b/register`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: {
          en: `${BASE_URL}/b2b/register`,
          vi: `${BASE_URL}/vi/b2b/register`,
          zh: `${BASE_URL}/zh/b2b/register`,
        },
      },
    },
    {
      url: `${BASE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          en: `${BASE_URL}/about`,
          vi: `${BASE_URL}/vi/about`,
          zh: `${BASE_URL}/zh/about`,
        },
      },
    },
    {
      url: `${BASE_URL}/about/team`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: {
          en: `${BASE_URL}/about/team`,
          vi: `${BASE_URL}/vi/about/team`,
          zh: `${BASE_URL}/zh/about/team`,
        },
      },
    },
    {
      url: `${BASE_URL}/about/registration`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
      alternates: {
        languages: {
          en: `${BASE_URL}/about/registration`,
          vi: `${BASE_URL}/vi/about/registration`,
          zh: `${BASE_URL}/zh/about/registration`,
        },
      },
    },
    {
      url: `${BASE_URL}/about/why-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          en: `${BASE_URL}/about/why-us`,
          vi: `${BASE_URL}/vi/about/why-us`,
          zh: `${BASE_URL}/zh/about/why-us`,
        },
      },
    },
    {
      url: `${BASE_URL}/about/policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
      alternates: {
        languages: {
          en: `${BASE_URL}/about/policy`,
          vi: `${BASE_URL}/vi/about/policy`,
          zh: `${BASE_URL}/zh/about/policy`,
        },
      },
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: {
        languages: {
          en: `${BASE_URL}/blog`,
          vi: `${BASE_URL}/vi/blog`,
          zh: `${BASE_URL}/zh/blog`,
        },
      },
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.6,
      alternates: {
        languages: {
          en: `${BASE_URL}/contact`,
          vi: `${BASE_URL}/vi/contact`,
          zh: `${BASE_URL}/zh/contact`,
        },
      },
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: {
          en: `${BASE_URL}/faq`,
          vi: `${BASE_URL}/vi/faq`,
          zh: `${BASE_URL}/zh/faq`,
        },
      },
    },
    {
      url: `${BASE_URL}/visa-info`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: {
          en: `${BASE_URL}/visa-info`,
          vi: `${BASE_URL}/vi/visa-info`,
          zh: `${BASE_URL}/zh/visa-info`,
        },
      },
    },
    {
      url: `${BASE_URL}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          en: `${BASE_URL}/terms`,
          vi: `${BASE_URL}/vi/terms`,
          zh: `${BASE_URL}/zh/terms`,
        },
      },
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          en: `${BASE_URL}/privacy-policy`,
          vi: `${BASE_URL}/vi/privacy-policy`,
          zh: `${BASE_URL}/zh/privacy-policy`,
        },
      },
    },
    {
      url: `${BASE_URL}/booking-conditions`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          en: `${BASE_URL}/booking-conditions`,
          vi: `${BASE_URL}/vi/booking-conditions`,
          zh: `${BASE_URL}/zh/booking-conditions`,
        },
      },
    },
    {
      url: `${BASE_URL}/cancellation-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
      alternates: {
        languages: {
          en: `${BASE_URL}/cancellation-policy`,
          vi: `${BASE_URL}/vi/cancellation-policy`,
          zh: `${BASE_URL}/zh/cancellation-policy`,
        },
      },
    },
  ];

  // Destination pages
  const destinationPages: MetadataRoute.Sitemap = DESTINATIONS.map((dest) => ({
    url: `${BASE_URL}/tours/${dest.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
    alternates: {
      languages: {
        en: `${BASE_URL}/tours/${dest.slug}`,
        vi: `${BASE_URL}/vi/tours/${dest.slug}`,
        zh: `${BASE_URL}/zh/tours/${dest.slug}`,
      },
    },
  }));

  // Tour detail pages
  const tourPages: MetadataRoute.Sitemap = SAMPLE_TOURS.map((tour) => ({
    url: `${BASE_URL}/tours/${tour.destination.slug}/${tour.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
    alternates: {
      languages: {
        en: `${BASE_URL}/tours/${tour.destination.slug}/${tour.slug}`,
        vi: `${BASE_URL}/vi/tours/${tour.destination.slug}/${tour.slug}`,
        zh: `${BASE_URL}/zh/tours/${tour.destination.slug}/${tour.slug}`,
      },
    },
  }));

  // Tour style pages
  const stylePages: MetadataRoute.Sitemap = TOUR_STYLES.map((style) => ({
    url: `${BASE_URL}/styles/${style.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        en: `${BASE_URL}/styles/${style.slug}`,
        vi: `${BASE_URL}/vi/styles/${style.slug}`,
        zh: `${BASE_URL}/zh/styles/${style.slug}`,
      },
    },
  }));

  return [
    ...staticPages,
    ...destinationPages,
    ...tourPages,
    ...stylePages,
  ];
}
