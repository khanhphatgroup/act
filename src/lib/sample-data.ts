// Sample tour data for development (will be replaced by Sanity CMS data)

export const SAMPLE_TOURS = [
  {
    _id: "1",
    slug: "vietnam-highlights",
    title: "Vietnam Highlights",
    tourCode: "CV14A",
    tripType: "private" as const,
    duration: 14,
    routeSummary: ["Hanoi", "Ha Long Bay", "Hue", "Hoi An", "Ho Chi Minh City", "Mekong Delta"],
    bestSelling: true,
    featured: true,
    destination: { title: "Vietnam", slug: "vietnam" },
    styles: [{ title: "Cultural & Historical", slug: "cultural-historical" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Vietnam Highlights" }],
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&q=80",
    overview: "Experience the best of Vietnam with our 14-day highlights tour. From the bustling streets of Hanoi to the tranquil waters of Ha Long Bay, the imperial city of Hue, the ancient town of Hoi An, and the vibrant Ho Chi Minh City.",
  },
  {
    _id: "2",
    slug: "scenic-vietnam",
    title: "Scenic Vietnam",
    tourCode: "CV18B",
    tripType: "private" as const,
    duration: 18,
    routeSummary: ["Hanoi", "Sapa", "Ha Long Bay", "Ninh Binh", "Hue", "Hoi An", "Da Lat", "Ho Chi Minh City"],
    bestSelling: true,
    featured: true,
    destination: { title: "Vietnam", slug: "vietnam" },
    styles: [{ title: "Adventure", slug: "adventure" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Scenic Vietnam" }],
    image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=600&q=80",
    overview: "A comprehensive journey through Vietnam's most breathtaking landscapes, from the terraced rice fields of Sapa to the sandy beaches of the south.",
  },
  {
    _id: "3",
    slug: "sapa-trekking-adventure",
    title: "Sapa Trekking & Homestay",
    tourCode: "CV05T",
    tripType: "private" as const,
    duration: 5,
    routeSummary: ["Hanoi", "Sapa", "Lao Cai", "Bac Ha"],
    bestSelling: false,
    featured: true,
    destination: { title: "Vietnam", slug: "vietnam" },
    styles: [{ title: "Adventure", slug: "adventure" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Sapa Trekking" }],
    image: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=600&q=80",
    overview: "Trek through stunning rice terraces, visit ethnic minority villages, and stay with local families in the mountains of northern Vietnam.",
  },
  {
    _id: "4",
    slug: "angkor-wat-discovery",
    title: "Angkor Wat Temple Discovery",
    tourCode: "CC05A",
    tripType: "private" as const,
    duration: 5,
    routeSummary: ["Phnom Penh", "Siem Reap", "Angkor Wat", "Tonle Sap"],
    bestSelling: true,
    featured: true,
    destination: { title: "Cambodia", slug: "cambodia" },
    styles: [{ title: "Cultural & Historical", slug: "cultural-historical" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Angkor Wat" }],
    image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=600&q=80",
    overview: "Explore the magnificent temples of Angkor, cruise on Tonle Sap Lake, and discover the rich history of the Khmer Empire.",
  },
  {
    _id: "5",
    slug: "luang-prabang-explorer",
    title: "Luang Prabang Explorer",
    tourCode: "CL06A",
    tripType: "private" as const,
    duration: 6,
    routeSummary: ["Vientiane", "Vang Vieng", "Luang Prabang", "Kuang Si Falls"],
    bestSelling: false,
    featured: false,
    destination: { title: "Laos", slug: "laos" },
    styles: [{ title: "Cultural & Historical", slug: "cultural-historical" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Luang Prabang" }],
    image: "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=600&q=80",
    overview: "Discover the UNESCO World Heritage city of Luang Prabang, visit stunning waterfalls, and experience the morning alms giving ceremony.",
  },
  {
    _id: "6",
    slug: "vietnam-cambodia-highlights",
    title: "Vietnam & Cambodia Highlights",
    tourCode: "CVC12A",
    tripType: "private" as const,
    duration: 12,
    routeSummary: ["Hanoi", "Ha Long Bay", "Hoi An", "Ho Chi Minh City", "Phnom Penh", "Siem Reap"],
    bestSelling: true,
    featured: true,
    destination: { title: "Vietnam & Cambodia", slug: "vietnam-cambodia" },
    styles: [{ title: "Cultural & Historical", slug: "cultural-historical" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Vietnam Cambodia" }],
    image: "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=600&q=80",
    overview: "The ultimate Indochina experience combining Vietnam's natural beauty with Cambodia's ancient temples in one unforgettable journey.",
  },
  {
    _id: "7",
    slug: "indochina-grand-tour",
    title: "Grand Indochina Tour",
    tourCode: "CVCL21A",
    tripType: "luxury-private" as const,
    duration: 21,
    routeSummary: ["Hanoi", "Ha Long Bay", "Hue", "Hoi An", "Ho Chi Minh City", "Phnom Penh", "Siem Reap", "Luang Prabang"],
    bestSelling: false,
    featured: true,
    destination: { title: "Vietnam, Cambodia & Laos", slug: "vietnam-cambodia-laos" },
    styles: [{ title: "Cultural & Historical", slug: "cultural-historical" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Grand Indochina" }],
    image: "https://images.unsplash.com/photo-1557750255-c76072572add?w=600&q=80",
    overview: "A comprehensive 21-day luxury journey through all three Indochina nations, experiencing the very best of Vietnam, Cambodia, and Laos.",
  },
  {
    _id: "8",
    slug: "vietnam-golf-classic",
    title: "Vietnam Golf Classic",
    tourCode: "CVG10A",
    tripType: "private" as const,
    duration: 10,
    routeSummary: ["Hanoi", "Ha Long Bay", "Da Nang", "Hoi An", "Ho Chi Minh City"],
    bestSelling: false,
    featured: false,
    destination: { title: "Vietnam", slug: "vietnam" },
    styles: [{ title: "Golf", slug: "golf" }],
    heroImages: [{ asset: { _ref: "" }, alt: "Vietnam Golf" }],
    image: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80",
    overview: "Play Vietnam's top championship courses while exploring the country's cultural highlights. A perfect blend of sport and sightseeing.",
  },
];

export function getSampleToursByDestination(destinationSlug: string) {
  return SAMPLE_TOURS.filter(
    (t) => t.destination.slug === destinationSlug
  );
}

export function getSampleToursByStyle(styleSlug: string) {
  return SAMPLE_TOURS.filter((t) =>
    t.styles.some((s) => s.slug === styleSlug)
  );
}

export function getSampleFeaturedTours() {
  return SAMPLE_TOURS.filter((t) => t.featured);
}

export function getSampleTourBySlug(slug: string) {
  return SAMPLE_TOURS.find((t) => t.slug === slug);
}
