import { posts } from "@/content/posts";

/** The stories with a picture, in the order they are featured. */
export const featured = ["prisma-8-early-access", "agentic-engineering", "bloom-index"].map((slug) =>
  posts.find((post) => post.slug === slug)!,
);
