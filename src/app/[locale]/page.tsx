import {
  HeroSection,
  StatsBar,
  DestinationShowcase,
  FeaturedTours,
  StyleShowcase,
  WhyChooseUs,
  TrustBadges,
  VideoTestimonial,
  CustomerGallery,
  B2BSection,
  TestimonialCarousel,
  CTABanner,
} from "@/components/home";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateOrganizationSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={generateOrganizationSchema()} />
      <HeroSection />
      <StatsBar />
      <DestinationShowcase />
      <FeaturedTours />
      <StyleShowcase />
      <WhyChooseUs />
      <TrustBadges />
      <VideoTestimonial />
      <TestimonialCarousel />
      <CustomerGallery />
      <B2BSection />
      <CTABanner />
    </>
  );
}
