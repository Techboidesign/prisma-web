import art from "@/lib/art/art.json";
import { CopyButton } from "@/components/ui/copy-button";
import { Drawing, Icon } from "@/components/ui/icon";

export const MCP_URL = "https://mcp.prisma.io/mcp";

const CONFIG = `{
  "mcpServers": {
    "Prisma": {
      "url": "${MCP_URL}"
    }
  }
}`;

/** `setup` is what a click copies. Without one the card opens the guide. */
type Agent = { name: keyof typeof art.agents; setup?: string };

const AGENTS: Agent[] = [
  { name: "Cursor", setup: CONFIG },
  { name: "VS Code", setup: CONFIG },
  { name: "Warp", setup: CONFIG },
  { name: "ChatGPT" },
  { name: "Claude", setup: `claude mcp add --transport http prisma ${MCP_URL}` },
  { name: "Windsurf", setup: CONFIG },
  { name: "Gemini", setup: `gemini mcp add --transport http Prisma ${MCP_URL} --scope user` },
];

const Name = ({ agent, hint }: { agent: Agent["name"]; hint: string }) => (
  <>
    <span className="agent__logo">
      <Drawing source={art.agents[agent]} />
    </span>
    <span className="agent__name">{agent}</span>
    <span className="agent__hint">{hint}</span>
  </>
);

function AgentCard({ name, setup }: Agent) {
  if (!setup) {
    return (
      <a className="agent" href="https://www.prisma.io/docs/ai/tools/mcp-server" target="_blank" rel="noopener">
        <span className="agent__action">
          <Icon name="arrow-up-right" />
        </span>
        <Name agent={name} hint="Open guide" />
      </a>
    );
  }
  return (
    <CopyButton className="agent" text={setup}>
      <span className="agent__action copy-button__idle">
        <Icon name="copy" />
      </span>
      <span className="agent__action copy-button__done">
        <Icon name="check" />
      </span>
      <Name agent={name} hint="Copy setup" />
    </CopyButton>
  );
}

export function AgentGrid() {
  return (
    <div className="agents reveal">
      {AGENTS.map((agent) => (
        <AgentCard {...agent} key={agent.name} />
      ))}
      <div className="agent agent--any">
        <span className="agent__name">Any AI agent</span>
        <code className="inline-code">{MCP_URL}</code>
      </div>
    </div>
  );
}
