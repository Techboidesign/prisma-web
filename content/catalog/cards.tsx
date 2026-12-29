import type { ComponentGroup } from "./types";

export const cards: ComponentGroup = {
  title: "Cards",
  icon: "cards-three",
  components: [
    {
      name: "Card",
      demo: "card",
      className: "card",
      figma: "card",
      origin: "eclipse",
      lead: "One idea with a heading. Lives in a .cards grid so edges line up with the page. A card never holds another card.",
      details: (
        <>
          Lives in a <code className="inline-code">.cards</code> grid so edges line up with the page. A card never holds
          another card.
        </>
      ),
      variants: {
        title: "Variants",
        rows: [
          ["cards--two", "Two per row on a desktop"],
          ["card--half", "One card that takes half a row"],
        ],
      },
      use: ["One idea with a heading and a short text", "A grid of two to four equals"],
      avoid: ["A card inside a card", "Long text. Use a normal section"],
      related: ["Feature tabs", "Post card", "Icon tile"],
      preview: { scale: 0.85, width: 20 },
    },
    {
      name: "Post card",
      demo: "post-card",
      className: "post",
      origin: "eclipse",
      lead: "Articles, news and customer stories.",
      use: ["Guides, news and customer stories"],
      avoid: ["Product features. Use Card"],
      related: ["Card", "Carousel", "Tag"],
      preview: { scale: 0.5, width: 20, demo: "post-card-preview" },
    },
    {
      name: "Pricing card",
      demo: "pricing-card",
      className: "plan",
      figma: "web-section-pricing-card",
      origin: "eclipse",
      lead: "A plan: who it is for, the price, one button, then what is in it.",
      variants: { title: "Variants", rows: [["plan--popular", "The one plan you recommend"]] },
      use: ["Three or four plans side by side"],
      avoid: ["One price without a choice", "More than eight points in the list"],
      related: ["Compare table", "Segmented control"],
      preview: { scale: 0.5, width: 20 },
    },
    {
      name: "Testimonial",
      demo: "testimonial",
      className: "quote",
      figma: "testimonial-card",
      origin: "eclipse",
      lead: "Someone’s own words. The text is a quiet grey and turns white on hover.",
      variants: {
        title: "Variants",
        rows: [
          ["quote--narrow", "Under 115 characters"],
          ["quote--wide", "Over 185 characters"],
        ],
      },
      use: ["Words a real person wrote, with their name"],
      avoid: ["Quotes without a source", "Marketing copy in quote marks"],
      related: ["Quote wall", "Person"],
      preview: { scale: 0.7, width: 24 },
    },
    {
      name: "Callout",
      react: { name: "CtaBox", file: "components/ui/section.tsx" },
      demo: "callout",
      className: "cta",
      figma: "web-section-cta",
      origin: "eclipse",
      lead: "A floating box between sections with one line of pitch and one button. Never as wide as the page.",
      use: ["One pitch between two sections", "Pointing to a page that fits what people just read"],
      avoid: ["More than one per page half", "Two buttons", "The end of a page. Use Closing"],
      related: ["Closing", "Banner"],
      preview: { scale: 0.5, width: 38 },
    },
    {
      name: "Logo tile",
      demo: "logo-tile",
      className: "logo-tile",
      origin: "site",
      lead: "A product we work with. The name is a tooltip, so rows can sit close together.",
      use: ["Tools and databases Prisma works with"],
      avoid: ["Customers. Use company names in a Logo roll"],
      related: ["Logo roll", "Tooltip"],
      preview: { scale: 0.75, width: 22 },
    },
  ],
};
