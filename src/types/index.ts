import type { DestinationSlug, TourStyleSlug } from "@/lib/constants";

export interface Tour {
  _id: string;
  title: string;
  slug: string;
  tourCode: string;
  tripType: "private" | "group" | "luxury-private";
  destination: Destination;
  styles: TourStyle[];
  duration: number;
  routeSummary: string[];
  priceFrom?: number;
  currency: string;
  groupSizeMin: number;
  groupSizeMax: number;
  heroImages: SanityImage[];
  overview: string;
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  pricingTable?: PricingTier[];
  faqs: FAQ[];
  featured: boolean;
  bestSelling: boolean;
  seoMeta: SEOMeta;
}

export interface Destination {
  _id: string;
  title: string;
  slug: DestinationSlug;
  countries: string[];
  heroImage: SanityImage;
  overview: string;
  keyFacts: DestinationFacts;
  tourCount?: number;
  seoMeta: SEOMeta;
}

export interface DestinationFacts {
  bestTime: string;
  currency: string;
  language: string;
  visa: string;
  timezone: string;
}

export interface TourStyle {
  _id: string;
  title: string;
  slug: TourStyleSlug;
  icon: string;
  description: string;
  heroImage: SanityImage;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  description: string;
  meals: ("breakfast" | "lunch" | "dinner")[];
  accommodation: string;
  image?: SanityImage;
}

export interface PricingTier {
  groupSize: string;
  pricePerPerson: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  photo: SanityImage;
  bio: string;
  order: number;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  heroImage: SanityImage;
  excerpt: string;
  body: unknown; // Portable text
  categories: string[];
  seoMeta: SEOMeta;
}

export interface Testimonial {
  _id: string;
  clientName: string;
  country: string;
  quote: string;
  rating: number;
  tourTitle?: string;
}

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
}

export interface SEOMeta {
  title: string;
  description: string;
  ogImage?: SanityImage;
}
