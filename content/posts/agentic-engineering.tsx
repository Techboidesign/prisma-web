import { ArticleList, ArticleSteps, ArticleTable, InlineCode } from "@/components/sections/article";
import type { Post } from "./types";

export const agenticEngineering: Post = {
  slug: "agentic-engineering",
  date: "2026-05-20",
  title: "Agentic Engineering at Prisma",
  summary: "The process, the roles and the documentation that let our agents work across many repositories.",
  tags: ["AI"],
  authors: ["tyler"],
  intro:
    "Our agents write a lot of code. What makes that work is everything around it: a process, a role, and documentation that both people and agents can read.",
  art: "agents",
  sections: [
    {
      title: "Engineering, not vibe coding",
      body: (
        <>
          <p>
            An engineer is part of every stage. They define the project, choose the architecture, review what comes
            back, and check that it does the job. Engineers direct, agents execute, engineers validate.
          </p>
          <p>Some issues that would have cost half a day are now closed in less than an hour.</p>
        </>
      ),
    },
    {
      title: "Drive: the process",
      body: (
        <>
          <p>Drive has five stages, and most of them are available as skills that an agent can run.</p>
          <ArticleSteps
            steps={[
              ["notepad", "Plan"],
              ["terminal-window", "Execute"],
              ["magnifying-glass", "Review"],
              ["rocket-launch", "Ship"],
              ["flag-checkered", "Delivery review"],
            ]}
          />
          <p>There are no sprints, story points or velocity charts in it.</p>
        </>
      ),
    },
    {
      title: "The Maker: the role",
      body: (
        <p>
          A Maker is a product engineer who owns an outcome, with many agents to help. Each one looks after a lane, a
          clear slice of the system. The product as a whole stays with the team.
        </p>
      ),
    },
    {
      title: "Ignite: the documentation",
      body: (
        <>
          <p>
            Agents only know what they can read. Ignite is one repository with the knowledge that doesn’t belong to a
            single codebase, in four layers.
          </p>
          <ArticleTable
            head={["Layer", "What it answers"]}
            rows={[
              ["Standards", "How we build"],
              ["Technology", "What exists and how it works"],
              ["Domain", "What we are building and why"],
              ["Plans", "What we do next"],
            ]}
          />
          <p>
            Build steps and the <InlineCode>AGENTS.md</InlineCode> file stay in the repository they describe. Changes to
            Ignite go through pull requests and reviews, like code.
          </p>
        </>
      ),
    },
    {
      title: "Early results",
      body: (
        <ArticleList
          items={[
            "Milestones that took a week are now done in a day.",
            "Tests are designed while planning, and every requirement has one.",
            "More projects run at the same time than we finished in the two months before.",
          ]}
        />
      ),
    },
  ],
};
