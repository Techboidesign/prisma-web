/** A heading or a tag as it stands in an address or an id: "Before you start" becomes before-you-start. */
export const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
