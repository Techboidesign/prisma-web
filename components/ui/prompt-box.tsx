import art from "@/lib/art/art.json";
import { CopyCode } from "./code-block";
import { Drawing } from "./icon";

const AGENTS = ["Cursor", "Claude", "VS Code"] as const;

/** A prompt to copy into an agent. It looks like the place where it ends up. */
export function PromptBox({ prompt }: { prompt: string }) {
  return (
    <div className="composer">
      <p className="composer__text">{prompt}</p>
      <div className="composer__foot">
        {AGENTS.map((agent) => (
          <span className="composer__tool" aria-hidden="true" key={agent}>
            <Drawing source={art.agents[agent]} />
          </span>
        ))}
        <CopyCode text={prompt} label="Copy prompt" />
      </div>
    </div>
  );
}
