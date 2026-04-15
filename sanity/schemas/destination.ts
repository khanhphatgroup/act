export const destination = {
  name: "destination",
  title: "Destination",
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
      name: "countries",
      title: "Countries",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Vietnam", value: "vietnam" },
          { title: "Cambodia", value: "cambodia" },
          { title: "Laos", value: "laos" },
        ],
      },
    },
    {
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Alt Text",
          type: "string",
        },
      ],
    },
    {
      name: "overview",
      title: "Overview",
      type: "text",
      rows: 6,
    },
    {
      name: "keyFacts",
      title: "Key Facts",
      type: "object",
      fields: [
        { name: "bestTime", title: "Best Time to Visit", type: "string" },
        { name: "currency", title: "Currency", type: "string" },
        { name: "language", title: "Language", type: "string" },
        { name: "visa", title: "Visa Info", type: "string" },
        { name: "timezone", title: "Timezone", type: "string" },
      ],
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
};
