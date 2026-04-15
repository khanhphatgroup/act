export const siteSettings = {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    {
      name: "companyName",
      title: "Company Name",
      type: "string",
    },
    {
      name: "tagline",
      title: "Tagline",
      type: "string",
    },
    {
      name: "logo",
      title: "Logo",
      type: "image",
    },
    {
      name: "contactInfo",
      title: "Contact Info",
      type: "object",
      fields: [
        { name: "email", title: "Email", type: "string" },
        { name: "phone", title: "Phone", type: "string" },
        {
          name: "offices",
          title: "Offices",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                { name: "city", title: "City", type: "string" },
                { name: "country", title: "Country", type: "string" },
                { name: "address", title: "Address", type: "string" },
                { name: "phone", title: "Phone", type: "string" },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "socialLinks",
      title: "Social Links",
      type: "object",
      fields: [
        { name: "facebook", title: "Facebook", type: "url" },
        { name: "instagram", title: "Instagram", type: "url" },
        { name: "linkedin", title: "LinkedIn", type: "url" },
        { name: "youtube", title: "YouTube", type: "url" },
        { name: "tiktok", title: "TikTok", type: "url" },
      ],
    },
    {
      name: "registrationNumber",
      title: "Business Registration Number",
      type: "string",
    },
  ],
};
