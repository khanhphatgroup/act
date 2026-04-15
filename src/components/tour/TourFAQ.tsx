import { ChevronDown } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";

type FAQItem = {
  question: string;
  answer: string;
};

type TourFAQProps = {
  faqs: FAQItem[];
  /** If set, renders FAQPage schema markup */
  withSchema?: boolean;
};

const DEFAULT_TOUR_FAQS: FAQItem[] = [
  {
    question: "Can I customize this tour itinerary?",
    answer:
      "Absolutely! Every tour is 100% customizable. You can modify the duration, destinations, activities, accommodation level, and pace. Simply send us an inquiry and our travel expert will design a personalized itinerary based on your preferences.",
  },
  {
    question: "What is included in the tour price?",
    answer:
      "Our tours typically include accommodation with daily breakfast, private air-conditioned vehicle with driver, licensed English-speaking guide, entrance fees to all listed sites, meals as specified in the itinerary, and airport transfers. International flights, visa fees, travel insurance, personal expenses, and tips are not included.",
  },
  {
    question: "Do I need a visa for Vietnam, Cambodia, or Laos?",
    answer:
      "Most nationalities need a visa. Vietnam offers e-visas (valid 90 days), Cambodia has visa-on-arrival and e-visa options, and Laos provides visa-on-arrival at major entry points. We can assist with visa arrangements as part of your booking.",
  },
  {
    question: "What is the best time to visit Southeast Asia?",
    answer:
      "The best time varies by region. Generally, October to April offers the most pleasant weather across Indochina. Northern Vietnam is best from September to November, central Vietnam from February to May, and southern Vietnam is warm year-round with a dry season from December to April.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "We recommend booking at least 30 days in advance for the best availability, especially during peak season (October–March). However, we can sometimes accommodate last-minute requests. A 30% deposit secures your booking, with the balance due 30 days before departure.",
  },
  {
    question: "Is it safe to travel in Vietnam, Cambodia, and Laos?",
    answer:
      "Yes, Southeast Asia is generally very safe for tourists. Our guides are experienced and know the local areas well. We provide 24/7 on-trip support via phone and WhatsApp. We also recommend comprehensive travel insurance for added peace of mind.",
  },
  {
    question: "What type of accommodation do you use?",
    answer:
      "We use a range of properties from charming 3-star boutique hotels to luxury 5-star resorts, all personally vetted by our team. You can choose your preferred level when customizing your tour. Upgrades and specific hotel requests are always welcome.",
  },
  {
    question: "Do you offer tours for solo travelers?",
    answer:
      "Yes! We welcome solo travelers. All our tours are private, meaning you'll have your own guide and vehicle regardless of group size. Solo travelers enjoy the same personalized experience as couples or groups.",
  },
];

export function TourFAQ({ faqs, withSchema = true }: TourFAQProps) {
  const questions = faqs.length > 0 ? faqs : DEFAULT_TOUR_FAQS;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div>
      {withSchema && <JsonLd data={schemaData} />}
      <h2 className="mb-6 font-heading text-2xl font-bold text-brand-primary">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {questions.map((faq, i) => (
          <details
            key={i}
            className="group rounded-xl border border-border bg-white"
          >
            <summary className="flex cursor-pointer items-center justify-between p-5 list-none">
              <h3 className="pr-4 font-heading text-base font-semibold text-foreground group-open:text-brand-primary">
                {faq.question}
              </h3>
              <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
            </summary>
            <div className="border-t border-border px-5 pb-5 pt-3">
              <p className="font-body text-sm leading-relaxed text-muted">
                {faq.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
