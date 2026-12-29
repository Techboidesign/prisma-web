import type { ReactNode } from "react";
import { Accordion } from "@/components/ui/accordion";

const Code = ({ children }: { children: ReactNode }) => <code className="inline-code">{children}</code>;

const QUESTIONS: [question: string, answer: ReactNode][] = [
  [
    "Is Prisma Studio free?",
    "Yes. Studio is free to run locally, and Studio in Prisma Console is included on every plan, including Free. Embedding it in your own app is free for production use under Apache 2.0.",
  ],
  [
    "How do I open Prisma Studio?",
    <>
      In a Prisma ORM project, run <Code>npx prisma studio</Code>. It opens the database your config names, in your
      browser at <Code>localhost:5555</Code>. For any other database, pass a connection string with <Code>--db</Code>.
    </>,
  ],
  [
    "Is there a download or desktop app?",
    "No download is needed. Studio opens in your browser with one command, or inside Prisma Console. The old desktop app stopped getting updates in 2022.",
  ],
  [
    "Does it work with any PostgreSQL database?",
    "Yes. Point it at any Postgres database with a connection string, on your machine, on Prisma Postgres or with another host. It also supports MySQL and SQLite.",
  ],
  [
    "Do I need Prisma ORM to use it?",
    "No. Start it with a connection string, and Studio reads the tables straight from your database.",
  ],
  [
    "Can I change the port?",
    <>
      Yes. Studio uses port 5555. Pass <Code>--port</Code> to pick another, and <Code>--no-browser</Code> to start it
      without opening a tab.
    </>,
  ],
  [
    "Can my team use Studio together?",
    "Yes, in Prisma Console. Every Prisma Postgres database has a Studio tab, and workspace members with the Admin or Developer role can use it.",
  ],
  [
    "How is it different from a desktop Postgres client?",
    "Desktop clients are built for broad database administration. Studio opens from one command, lives in Prisma Console so your team needs no local setup, and can be embedded in your own app.",
  ],
];

export const Questions = () => <Accordion items={QUESTIONS} name="studio-faq" open={0} />;
