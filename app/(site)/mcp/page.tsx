import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { Button, ButtonRow } from "@/components/ui/button";
import { Icon, IconTile } from "@/components/ui/icon";
import { Clip } from "@/components/ui/media";
import { Closing, Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { vars } from "@/lib/cx";
import { AgentGrid } from "./_components/agents";
import { Ask } from "./_components/composer";
import { UseCases } from "./_components/use-cases";

export const metadata: Metadata = {
  title: "Prisma MCP Server | Your database workflow, powered by AI",
  description:
    "Manage your databases with natural language via MCP in Claude, Codex, Cursor, Warp, ChatGPT, and other AI agents.",
};

const FACTS = [
  {
    icon: "chat-circle-text",
    title: "Natural language",
    text: "Create, change and query databases in plain words, straight from the chat.",
  },
  {
    icon: "plugs-connected",
    title: "Any AI agent",
    text: "Claude, Cursor, VS Code, ChatGPT, or the one you already use.",
  },
  { icon: "lightning", title: "2-minute setup", text: "Add one URL to your agent, sign in, and start asking." },
  {
    icon: "lock-simple",
    title: "Enterprise-grade",
    text: "Security and OAuth are built in, with nothing to configure.",
  },
];

function Hero() {
  return (
    <section className="section hero hero--glow">
      <FieldCanvas kind="code" />
      <div className="hero__body">
        <p className="eyebrow">
          <Icon name="plugs-connected" />
          Prisma MCP Server
        </p>
        <h1 className="display" style={vars({ i: 1 })}>
          Your database workflow, powered by AI
        </h1>
        <p className="subtitle" style={vars({ i: 2 })}>
          Manage your databases with natural language via MCP in Claude, Codex, Cursor, Warp, ChatGPT, and other AI
          agents.
        </p>
        <Ask />
        <div style={vars({ i: 3 })}>
          <ButtonRow className="button-row--center">
            <Button to="#agents" size="lg" icon="arrow-down">
              Add MCP Server
            </Button>
            <Button to="docs" size="lg" variant="secondary" icon="book-open">
              Read the docs
            </Button>
          </ButtonRow>
        </div>
      </div>
    </section>
  );
}

function AtAGlance() {
  return (
    <Section className="section--flush" label="At a glance">
      <div className="watch reveal">
        <ul className="watch__facts">
          {FACTS.map(({ icon, title, text }) => (
            <li className="watch__fact" key={title}>
              <IconTile icon={icon} />
              <div>
                <h3 className="heading heading--sm">{title}</h3>
                <p className="small">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <Clip
          id="jFm41OPnOUc"
          title="Prisma’s MCP server, easy Postgres databases for your AI tools"
          poster="mcpvideo.webp"
        />
      </div>
    </Section>
  );
}

export default function Mcp() {
  return (
    <>
      <Hero />
      <AtAGlance />
      <Section
        id="agents"
        center
        head={
          <>
            <h2 className="title">Works with your AI agent</h2>
            <p className="copy">
              Works with any AI agent, whether you prefer to use a remote or a local server, we’ve got you. Pick yours
              to copy its setup.
            </p>
          </>
        }
      >
        <AgentGrid />
        <p className="text-center section__more">
          <SiteLink to="discord" className="link">
            Want to see your tool listed?
          </SiteLink>
        </p>
      </Section>
      <Section
        center
        head={
          <>
            <h2 className="title">What can I do with MCP?</h2>
            <p className="copy">Pick a task, copy the prompt, paste it into your agent.</p>
          </>
        }
      >
        <UseCases />
      </Section>
      <Closing
        title="Start building with AI"
        text="Join thousands of developers, and agents, already using Prisma MCP for faster, more intuitive database workflows."
        note="2-minute setup. Works with all MCP tools."
      >
        <Button to="#agents" icon="arrow-up">
          Add MCP server
        </Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
    </>
  );
}
