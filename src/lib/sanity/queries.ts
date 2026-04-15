import { sanityClient } from "./client";

// --- Tour Queries ---

export async function getToursByDestination(destinationSlug: string) {
  return sanityClient.fetch(
    `*[_type == "tour" && destination->slug.current == $slug] | order(bestSelling desc, featured desc, title asc) {
      _id, title, "slug": slug.current, tourCode, tripType,
      destination->{ title, "slug": slug.current },
      "styles": styles[]->{ title, "slug": slug.current },
      duration, routeSummary, priceFrom, currency,
      heroImages[0],
      featured, bestSelling
    }`,
    { slug: destinationSlug }
  );
}

export async function getToursByStyle(styleSlug: string) {
  return sanityClient.fetch(
    `*[_type == "tour" && $slug in styles[]->slug.current] | order(bestSelling desc, featured desc, title asc) {
      _id, title, "slug": slug.current, tourCode, tripType,
      destination->{ title, "slug": slug.current },
      "styles": styles[]->{ title, "slug": slug.current },
      duration, routeSummary, priceFrom, currency,
      heroImages[0],
      featured, bestSelling
    }`,
    { slug: styleSlug }
  );
}

export async function getTourBySlug(
  destinationSlug: string,
  tourSlug: string
) {
  return sanityClient.fetch(
    `*[_type == "tour" && slug.current == $tourSlug && destination->slug.current == $destSlug][0] {
      _id, title, "slug": slug.current, tourCode, tripType,
      destination->{ title, "slug": slug.current, overview, keyFacts },
      "styles": styles[]->{ title, "slug": slug.current, icon },
      duration, routeSummary, priceFrom, currency, groupSizeMin, groupSizeMax,
      heroImages,
      overview, highlights,
      itinerary[]{ dayNumber, title, description, meals, accommodation, image },
      inclusions, exclusions,
      pricingTable[]{ groupSize, pricePerPerson },
      faqs[]{ question, answer },
      bestSelling, seoMeta
    }`,
    { tourSlug, destSlug: destinationSlug }
  );
}

export async function getFeaturedTours() {
  return sanityClient.fetch(
    `*[_type == "tour" && featured == true] | order(bestSelling desc, title asc) [0...6] {
      _id, title, "slug": slug.current, tourCode, tripType,
      destination->{ title, "slug": slug.current },
      "styles": styles[]->{ title, "slug": slug.current },
      duration, routeSummary, priceFrom, currency,
      heroImages[0],
      featured, bestSelling
    }`
  );
}

export async function getAllTourSlugs() {
  return sanityClient.fetch(
    `*[_type == "tour"] { "slug": slug.current, "destination": destination->slug.current }`
  );
}

// --- Destination Queries ---

export async function getAllDestinations() {
  return sanityClient.fetch(
    `*[_type == "destination"] | order(title asc) {
      _id, title, "slug": slug.current, countries,
      heroImage, overview, keyFacts,
      "tourCount": count(*[_type == "tour" && destination._ref == ^._id])
    }`
  );
}

export async function getDestinationBySlug(slug: string) {
  return sanityClient.fetch(
    `*[_type == "destination" && slug.current == $slug][0] {
      _id, title, "slug": slug.current, countries,
      heroImage, overview, keyFacts, seoMeta,
      "tourCount": count(*[_type == "tour" && destination._ref == ^._id])
    }`,
    { slug }
  );
}

// --- Tour Style Queries ---

export async function getAllTourStyles() {
  return sanityClient.fetch(
    `*[_type == "tourStyle"] | order(title asc) {
      _id, title, "slug": slug.current, icon, description, heroImage
    }`
  );
}

// --- Blog Queries ---

export async function getBlogPosts(limit = 10) {
  return sanityClient.fetch(
    `*[_type == "blogPost"] | order(publishedAt desc) [0...$limit] {
      _id, title, "slug": slug.current, author, publishedAt,
      heroImage, excerpt, categories
    }`,
    { limit }
  );
}

export async function getBlogPostBySlug(slug: string) {
  return sanityClient.fetch(
    `*[_type == "blogPost" && slug.current == $slug][0] {
      _id, title, "slug": slug.current, author, publishedAt,
      heroImage, body, categories, seoMeta
    }`,
    { slug }
  );
}

// --- Team & Testimonials ---

export async function getTeamMembers() {
  return sanityClient.fetch(
    `*[_type == "teamMember"] | order(order asc) {
      _id, name, role, photo, bio
    }`
  );
}

export async function getTestimonials() {
  return sanityClient.fetch(
    `*[_type == "testimonial"] | order(_createdAt desc) {
      _id, clientName, country, quote, rating, tourTitle
    }`
  );
}

// --- Generic Pages ---

export async function getPageBySlug(slug: string) {
  return sanityClient.fetch(
    `*[_type == "page" && slug.current == $slug][0] {
      _id, title, "slug": slug.current, body, seoMeta
    }`,
    { slug }
  );
}

// --- Site Settings ---

export async function getSiteSettings() {
  return sanityClient.fetch(
    `*[_type == "siteSettings"][0] {
      companyName, tagline, logo, contactInfo, socialLinks, registrationNumber
    }`
  );
}

// --- FAQ ---

export async function getFAQs(category?: string) {
  const filter = category
    ? `*[_type == "faq" && category == $category]`
    : `*[_type == "faq"]`;

  return sanityClient.fetch(
    `${filter} | order(order asc) { _id, question, answer, category }`,
    { category }
  );
}
