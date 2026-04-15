export const testimonial = {
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    {
      name: "clientName",
      title: "Client Name",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "country",
      title: "Country",
      type: "string",
    },
    {
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "rating",
      title: "Rating (1-5)",
      type: "number",
      validation: (Rule: { required: () => { (): unknown; min: (n: number) => { (): unknown; max: (n: number) => unknown } } }) =>
        Rule.required().min(1).max(5),
    },
    {
      name: "tourTitle",
      title: "Tour Title",
      type: "string",
      description: "Optional: which tour did this client take?",
    },
  ],
  preview: {
    select: {
      title: "clientName",
      subtitle: "country",
    },
  },
};
