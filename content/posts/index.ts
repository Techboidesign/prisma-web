import { bloomIndex } from "./bloom-index";
import { prisma8EarlyAccess } from "./prisma-8-early-access";
import { agenticEngineering } from "./agentic-engineering";
import { aiSafety } from "./ai-safety";
import { notTheBottleneck } from "./not-the-bottleneck";
import { aprilMilestone } from "./april-milestone";
import { extensionAuthors } from "./extension-authors";
import { dataMigrations } from "./data-migrations";
import { createPrisma } from "./create-prisma";
import { postgresPubSub } from "./postgres-pub-sub";
import type { Post } from "./types";

export { AUTHORS, type AuthorId } from "./authors";
export type { Post };

// Posts of May 2026 on prisma.io/blog, newest first. Titles, dates, authors, facts, numbers and commands are the
// real ones, the text is a shorter version in our own words.
export const posts: Post[] = [
  bloomIndex,
  prisma8EarlyAccess,
  agenticEngineering,
  aiSafety,
  notTheBottleneck,
  aprilMilestone,
  extensionAuthors,
  dataMigrations,
  createPrisma,
  postgresPubSub,
];
