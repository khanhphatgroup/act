export const tour = {
  name: "tour",
  title: "Tour",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "tourCode",
      title: "Tour Code",
      type: "string",
      description: "Unique tour identifier, e.g. CV14A",
    },
    {
      name: "tripType",
      title: "Trip Type",
      type: "string",
      options: {
        list: [
          { title: "Private Tour", value: "private" },
          { title: "Group Tour", value: "group" },
          { title: "Luxury Private Tour", value: "luxury-private" },
        ],
      },
      initialValue: "private",
    },
    {
      name: "destination",
      title: "Destination",
      type: "reference",
      to: [{ type: "destination" }],
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "styles",
      title: "Tour Styles",
      type: "array",
      of: [{ type: "reference", to: [{ type: "tourStyle" }] }],
    },
    {
      name: "duration",
      title: "Duration (days)",
      type: "number",
      validation: (Rule: { required: () => { (): unknown; min: (n: number) => unknown } }) =>
        Rule.required().min(1),
    },
    {
      name: "routeSummary",
      title: "Route Summary",
      type: "array",
      of: [{ type: "string" }],
      description: "List of cities/stops in order, e.g. ['Hanoi', 'Ha Long Bay', 'Hoi An', 'Ho Chi Minh City']",
    },
    {
      name: "priceFrom",
      title: "Price From (USD) — optional, hidden on B2B",
      type: "number",
    },
    {
      name: "currency",
      title: "Currency",
      type: "string",
      initialValue: "USD",
    },
    {
      name: "groupSizeMin",
      title: "Min Group Size",
      type: "number",
      initialValue: 2,
    },
    {
      name: "groupSizeMax",
      title: "Max Group Size",
      type: "number",
      initialValue: 15,
    },
    {
      name: "heroImages",
      title: "Hero Images",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", title: "Alt Text", type: "string" }],
        },
      ],
    },
    {
      name: "overview",
      title: "Overview",
      type: "text",
      rows: 8,
    },
    {
      name: "highlights",
      title: "Highlights",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "itinerary",
      title: "Itinerary",
      type: "array",
      of: [{ type: "itineraryDay" }],
    },
    {
      name: "inclusions",
      title: "Inclusions",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "exclusions",
      title: "Exclusions",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "pricingTable",
      title: "Pricing Table (optional, for B2C only)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "groupSize", title: "Group Size", type: "string" },
            { name: "pricePerPerson", title: "Price Per Person", type: "number" },
          ],
        },
      ],
    },
    {
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "question", title: "Question", type: "string" },
            { name: "answer", title: "Answer", type: "text" },
          ],
        },
      ],
    },
    {
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "bestSelling",
      title: "Best Selling",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "seoMeta",
      title: "SEO",
      type: "object",
      fields: [
        { name: "title", title: "SEO Title", type: "string" },
        { name: "description", title: "SEO Description", type: "text", rows: 3 },
        { name: "ogImage", title: "OG Image", type: "image" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      code: "tourCode",
      destination: "destination.title",
      media: "heroImages.0",
    },
    prepare({
      title,
      code,
      destination,
      media,
    }: {
      title: string;
      code: string;
      destination: string;
      media: unknown;
    }) {
      return {
        title: code ? `[${code}] ${title}` : title,
        subtitle: destination,
        media,
      };
    },
  },
};
