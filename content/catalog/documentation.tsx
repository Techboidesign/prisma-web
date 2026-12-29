import type { ComponentGroup } from "./types";

export const documentation: ComponentGroup = {
  title: "Documentation",
  icon: "book-open",
  components: [
    {
      name: "Docs callout",
      demo: "docs-callout",
      className: "callout",
      origin: "site",
      lead: "A tip next to the text it belongs to.",
      use: ["A tip next to the text it belongs to", "A warning before a risky step"],
      avoid: ["Marketing. Use Callout", "Every paragraph"],
      related: ["Alert", "Banner"],
      preview: {
        scale: 0.75,
        width: 22,
      },
    },
    {
      name: "Type table",
      demo: "type-table",
      className: "type-row",
      figma: "type-table",
      origin: "eclipse",
      lead: "Props and options. The row shows name and type, and opens for the details.",
      use: ["Props, options and API fields"],
      avoid: ["Plain text. Use Accordion", "Two short options"],
      related: ["Accordion", "Table"],
      preview: {
        scale: 0.75,
        width: 24,
      },
    },
    {
      name: "Numbered guide",
      react: { name: "DocSteps", file: "components/docs/doc-content.tsx" },
      demo: "numbered-guide",
      className: "doc-steps",
      origin: "eclipse",
      lead: "A task with an order, with room for text and code under every step.",
      use: ["Tasks people follow from top to bottom"],
      avoid: ["Showing progress. Use Steps", "Marketing. Use Timeline"],
      related: ["Steps", "Code block"],
      preview: {
        scale: 0.56,
        width: 22,
      },
    },
    {
      name: "Docs card",
      demo: "docs-card",
      className: "doc-card",
      origin: "eclipse",
      lead: "The next page to read, with one line on what is in it.",
      use: ["The next page to read", "Guides on a start page"],
      avoid: ["Features. Use Card"],
      related: ["Card", "Link"],
      preview: {
        scale: 0.75,
        width: 20,
      },
    },
  ],
};
