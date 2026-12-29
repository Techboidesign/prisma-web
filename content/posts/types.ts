import type { ReactNode } from "react";
import type { AuthorId } from "./authors";

export type Post = {
  /** The address: /blog/<slug> */
  slug: string;
  /** 2026-05-06 */
  date: string;
  title: string;
  /** For the list and for search engines. */
  summary: string;
  tags: string[];
  authors: AuthorId[];
  intro: string;
  /** The picture of the post. It stands on top of the text and on its card. */
  art?: "contract" | "agents" | "bloom";
  /** Text before the first heading. */
  opening?: ReactNode;
  /** The headings also make up "On this page". */
  sections: { title: string; body: ReactNode }[];
};
