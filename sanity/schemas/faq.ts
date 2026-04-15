export const faq = {
  name: "faq",
  title: "FAQ",
  type: "document",
  fields: [
    {
      name: "question",
      title: "Question",
      type: "string",
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "answer",
      title: "Answer",
      type: "text",
      rows: 4,
      validation: (Rule: { required: () => unknown }) => Rule.required(),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "General", value: "general" },
          { title: "Booking", value: "booking" },
          { title: "Visa", value: "visa" },
          { title: "Payment", value: "payment" },
          { title: "Cancellation", value: "cancellation" },
          { title: "B2B", value: "b2b" },
        ],
      },
    },
    {
      name: "order",
      title: "Display Order",
      type: "number",
    },
  ],
  preview: {
    select: {
      title: "question",
      subtitle: "category",
    },
  },
};
