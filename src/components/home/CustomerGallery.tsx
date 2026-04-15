"use client";

import { useState } from "react";
import { Heading } from "@/components/ui/Heading";
import { Container } from "@/components/ui/Container";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";

const CUSTOMER_GALLERIES = [
  {
    id: "trevor-janet",
    names: "Mr. Trevor & Mrs. Janet",
    country: "Australia",
    tour: "Vietnam Highlights 14 Days",
    photoCount: 42,
    coverImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=80",
    photos: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80",
      "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=800&q=80",
    ],
  },
  {
    id: "karen-family",
    names: "Karen & Family",
    country: "United Kingdom",
    tour: "Vietnam & Cambodia 12 Days",
    photoCount: 28,
    coverImage:
      "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=400&q=80",
    photos: [
      "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=800&q=80",
      "https://images.unsplash.com/photo-1557750255-c76072572add?w=800&q=80",
      "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&q=80",
    ],
  },
  {
    id: "jeffrey-friends",
    names: "Jeffrey & Friends",
    country: "United States",
    tour: "Grand Indochina 21 Days",
    photoCount: 56,
    coverImage:
      "https://images.unsplash.com/photo-1557750255-c76072572add?w=400&q=80",
    photos: [
      "https://images.unsplash.com/photo-1557750255-c76072572add?w=800&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
    ],
  },
  {
    id: "teddy-palm",
    names: "Mr. Teddy Palm",
    country: "United States",
    tour: "Scenic Vietnam 18 Days",
    photoCount: 34,
    coverImage:
      "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=400&q=80",
    photos: [
      "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&q=80",
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80",
      "https://images.unsplash.com/photo-1540611025311-01df3cde54b5?w=800&q=80",
    ],
  },
  {
    id: "anna-mueller",
    names: "Anna & Thomas Mueller",
    country: "Germany",
    tour: "Vietnam Highlights 14 Days",
    photoCount: 19,
    coverImage:
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=400&q=80",
    photos: [
      "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800&q=80",
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80",
    ],
  },
  {
    id: "chen-family",
    names: "Chen Wei & Family",
    country: "China",
    tour: "Sapa Trekking 5 Days",
    photoCount: 24,
    coverImage:
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400&q=80",
    photos: [
      "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80",
      "https://images.unsplash.com/photo-1504457047772-27faf1c00561?w=800&q=80",
    ],
  },
];

export function CustomerGallery() {
  const [activeGallery, setActiveGallery] = useState<string | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const gallery = CUSTOMER_GALLERIES.find((g) => g.id === activeGallery);

  const openGallery = (id: string) => {
    setActiveGallery(id);
    setPhotoIndex(0);
  };

  const closeGallery = () => {
    setActiveGallery(null);
    setPhotoIndex(0);
  };

  const prevPhoto = () => {
    if (!gallery) return;
    setPhotoIndex((i) => (i === 0 ? gallery.photos.length - 1 : i - 1));
  };

  const nextPhoto = () => {
    if (!gallery) return;
    setPhotoIndex((i) => (i === gallery.photos.length - 1 ? 0 : i + 1));
  };

  return (
    <>
      <section className="bg-white py-20">
        <Container>
          <div className="mb-12 text-center">
            <Heading as="h2">Our Customers&apos; Experiences</Heading>
            <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-muted">
              Real photos from real travelers. See how our guests captured their
              unforgettable moments across Southeast Asia.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CUSTOMER_GALLERIES.map((g) => (
              <button
                key={g.id}
                onClick={() => openGallery(g.id)}
                className="group relative overflow-hidden rounded-2xl text-left"
              >
                <div className="aspect-[4/3]">
                  <img
                    src={g.coverImage}
                    alt={`Photos from ${g.names}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="rounded-full bg-white/90 p-3">
                    <Camera className="h-6 w-6 text-brand-primary" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-ui text-sm font-bold text-white">
                    {g.names}
                  </p>
                  <p className="font-ui text-xs text-white/70">
                    {g.country} — {g.tour}
                  </p>
                  <p className="mt-1 flex items-center gap-1 font-ui text-xs text-brand-amber">
                    <Camera className="h-3 w-3" />
                    {g.photoCount} photos
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Photo Modal */}
      {gallery && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
          onClick={closeGallery}
        >
          <button
            onClick={closeGallery}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm hover:bg-white/20"
            aria-label="Close gallery"
          >
            <X className="h-6 w-6" />
          </button>

          <div
            className="relative flex max-h-[80vh] max-w-4xl items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={prevPhoto}
              className="absolute -left-12 z-10 hidden rounded-full bg-white/10 p-2 text-white backdrop-blur-sm hover:bg-white/20 sm:flex"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <img
              src={gallery.photos[photoIndex]}
              alt={`Photo ${photoIndex + 1} from ${gallery.names}`}
              className="max-h-[80vh] rounded-xl object-contain"
            />

            <button
              onClick={nextPhoto}
              className="absolute -right-12 z-10 hidden rounded-full bg-white/10 p-2 text-white backdrop-blur-sm hover:bg-white/20 sm:flex"
              aria-label="Next photo"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="absolute bottom-6 left-0 right-0 text-center">
            <p className="font-ui text-sm font-bold text-white">
              {gallery.names}
            </p>
            <p className="font-ui text-xs text-white/60">
              Photo {photoIndex + 1} of {gallery.photos.length} —{" "}
              {gallery.tour}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
