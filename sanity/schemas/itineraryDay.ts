export const itineraryDay = {
  name: "itineraryDay",
  title: "Itinerary Day",
  type: "object",
  fields: [
    {
      name: "dayNumber",
      title: "Day Number",
      type: "number",
    },
    {
      name: "title",
      title: "Day Title",
      type: "string",
    },
    {
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    },
    {
      name: "meals",
      title: "Meals Included",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Breakfast", value: "breakfast" },
          { title: "Lunch", value: "lunch" },
          { title: "Dinner", value: "dinner" },
        ],
      },
    },
    {
      name: "accommodation",
      title: "Accommodation",
      type: "string",
    },
    {
      name: "image",
      title: "Day Image",
      type: "image",
      options: { hotspot: true },
    },
  ],
  preview: {
    select: {
      dayNumber: "dayNumber",
      title: "title",
    },
    prepare({ dayNumber, title }: { dayNumber: number; title: string }) {
      return { title: `Day ${dayNumber}: ${title}` };
    },
  },
};
