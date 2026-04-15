export const DESTINATIONS = [
  { slug: "vietnam", label: "Vietnam", countries: ["vietnam"] },
  { slug: "cambodia", label: "Cambodia", countries: ["cambodia"] },
  { slug: "laos", label: "Laos", countries: ["laos"] },
  {
    slug: "vietnam-cambodia",
    label: "Vietnam & Cambodia",
    countries: ["vietnam", "cambodia"],
  },
  {
    slug: "vietnam-laos",
    label: "Vietnam & Laos",
    countries: ["vietnam", "laos"],
  },
  {
    slug: "vietnam-cambodia-laos",
    label: "Vietnam, Cambodia & Laos",
    countries: ["vietnam", "cambodia", "laos"],
  },
] as const;

export const TOUR_STYLES = [
  { slug: "cultural-historical", label: "Cultural & Historical" },
  { slug: "adventure", label: "Adventure" },
  { slug: "honeymoon", label: "Honeymoon" },
  { slug: "mice-incentive", label: "MICE & Incentive" },
  { slug: "golf", label: "Golf" },
] as const;

export type DestinationSlug = (typeof DESTINATIONS)[number]["slug"];
export type TourStyleSlug = (typeof TOUR_STYLES)[number]["slug"];

export const SITE_CONFIG = {
  name: "Asia Creative Travel",
  legalName: "Asia Creative Travel Ltd",
  tagline: "Spectacular nature. Exceptional cuisine. Cultural diversity. Excellent service.",
  url: "https://asiacreativetravel.com",
  email: "info@asiacreativetravel.com",
  phone: "+(84) 24 7303 9886",
  hotline: "+(84) 916 060 756",
  foundedYear: 2018,
  logoUrl: "https://asiacreativetravel.com/wp-content/uploads/2022/04/logoact1.png",
  social: {
    instagram: "https://www.instagram.com/impressiatours",
    linkedin: "https://www.linkedin.com/company/impressia-tours-299b28281",
    tripadvisor: "https://www.tripadvisor.com/impressiatours",
    twitter: "https://twitter.com/Impressiatours",
  },
  offices: [
    {
      city: "Hanoi",
      country: "Vietnam",
      type: "Head Office" as const,
      address:
        "8th floor, Dai An building, 36-38 Dai An Street, Ha Dong District, Hanoi, Vietnam",
      phone: "+(84) 24 7303 9886",
      hotline: "+(84) 916 060 756",
      email: "info@asiacreativetravel.com",
    },
    {
      city: "New Delhi",
      country: "India",
      type: "Representative Office" as const,
      address:
        "89 1st Floor, Street No.4, Krishma Nagar, Safdarjung Enclave, New Delhi 110029, India",
      phone: "+91 84 700 26101",
      email: "sanjeevkumar@asiacreativetravel.com",
    },
    {
      city: "Jakarta",
      country: "Indonesia",
      type: "Representative Office" as const,
      address:
        "Jl. Bangka IX No.49, Kemang, Jakarta Selatan 12720, Indonesia",
      phone: "+62 813 98722389",
      email: "retno@asiacreativetravel.com",
    },
  ],
} as const;
