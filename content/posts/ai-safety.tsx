import { Callout } from "@/components/docs/doc-content";
import { Shell } from "@/components/docs/shell";
import { ArticleList, ArticleTable, InlineCode } from "@/components/sections/article";
import type { Post } from "./types";

export const aiSafety: Post = {
  slug: "ai-safety",
  date: "2026-05-19",
  title: "How to Use AI Safely and Responsibly",
  summary: "Token scopes, secrets, sandboxes, prompt injection, and how to review code an assistant wrote.",
  tags: ["AI"],
  authors: ["luiz", "matthias"],
  intro:
    "An assistant that can read your files and run commands has the same access as you do. These habits keep that useful without making it dangerous.",
  sections: [
    {
      title: "Give out small tokens",
      body: (
        <>
          <p>
            A token gives an assistant everything its owner can do. Start with read-only access, use short-lived tokens
            for writing, and take them back when the task is done.
          </p>
          <ArticleTable
            head={["Service", "Give", "Avoid"]}
            rows={[
              ["GitHub", <InlineCode>repo:read</InlineCode>, <InlineCode>admin:org</InlineCode>],
              ["Database", "Read-only connection", "Admin rights in production"],
              ["Cloud", "A narrow role", <InlineCode>*:*</InlineCode>],
              ["Issue tracker", "Read and comment", "Workspace admin"],
            ]}
          />
        </>
      ),
    },
    {
      title: "Keep secrets out of files",
      body: (
        <>
          <p>
            Agents can read your <InlineCode>.env</InlineCode> file. Keep production credentials out of it, and let a
            secret manager hand them to the app when it starts.
          </p>
          <Shell command="doppler run -- npm start" />
        </>
      ),
    },
    {
      title: "Put the agent in a sandbox",
      body: (
        <>
          <p>
            By default an agent sees your whole disk, including SSH keys and cloud credentials. A sandbox limits it to
            the project.
          </p>
          <ArticleTable
            head={["Sandbox", "Works on", "Effort"]}
            rows={[
              ["Claude Code sandbox", "macOS, Linux, WSL2", "Low"],
              ["Claude Code on the web", "Any browser", "Low"],
              ["Docker", "Everywhere", "Medium"],
            ]}
          />
        </>
      ),
    },
    {
      title: "Allow commands one by one",
      body: (
        <>
          <p>
            Long tasks are easier when some commands need no approval. Pick those by name, and never allow everything.
          </p>
          <ArticleTable
            head={["Fine to allow", "Never allow"]}
            rows={[
              [<InlineCode>npm test</InlineCode>, <InlineCode>rm *</InlineCode>],
              [<InlineCode>git diff *</InlineCode>, <InlineCode>git push *</InlineCode>],
              [<InlineCode>eslint *</InlineCode>, <InlineCode>curl *</InlineCode>],
            ]}
          />
        </>
      ),
    },
    {
      title: "Check skills before you install them",
      body: (
        <p>
          Skills and MCP servers are code from other people that runs with your rights. Look at the source, the
          permissions and the history, pin a version, and watch for names that are almost right.
        </p>
      ),
    },
    {
      title: "Expect hidden instructions",
      body: (
        <p>
          A README, an issue or a comment can contain text that is meant for your agent, not for you. Don’t let it run
          commands it found in files you don’t trust, and turn off the network while it explores them.
        </p>
      ),
    },
    {
      title: "Read what it wrote",
      body: (
        <>
          <ArticleList
            items={[
              "Requests to addresses you don’t know",
              "Encoded strings and code that runs other code",
              "Packages that have nothing to do with the task",
            ]}
          />
          <Callout title="The short version">
            Treat generated code like code from a stranger: review it, scan it, and test it before it ships.
          </Callout>
        </>
      ),
    },
  ],
};
