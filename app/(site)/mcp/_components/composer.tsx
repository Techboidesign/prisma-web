import art from "@/lib/art/art.json";
import { CopyCode } from "@/components/ui/code-block";
import { Drawing, Icon } from "@/components/ui/icon";
import { Rows } from "@/components/illustrations/frame";
import { TypedPrompt } from "./typed-prompt";

const TOOLS = ["Cursor", "Claude", "VS Code"] as const;
const DONE = ["Created project my-app", "Provisioned Postgres in us-east-1", "Wrote DATABASE_URL to .env"];

const Tools = ({ hidden }: { hidden?: boolean }) =>
  TOOLS.map((tool) => (
    <span className="composer__tool" aria-hidden={hidden} key={tool}>
      <Drawing source={art.agents[tool]} />
    </span>
  ));

/** The picture in the header: ask, and it happens. */
export function Ask() {
  const rows = DONE.map((task) => (
    <>
      <span className="rows__check">
        <Icon name="check-circle" />
      </span>
      <span className="rows__main">{task}</span>
    </>
  ));
  return (
    <div className="ask" data-live="">
      <div className="composer">
        <TypedPrompt text="Create a Postgres database for my app, and connect it" from={2} />
        <div className="composer__foot" aria-hidden="true">
          <Tools />
          <span className="composer__send">
            <Icon name="arrow-up" />
          </span>
        </div>
      </div>
      <div className="ask__result" aria-hidden="true">
        <Rows rows={rows} />
      </div>
    </div>
  );
}

/** A prompt to take along to your own agent. */
export function PromptToCopy({ prompt }: { prompt: string }) {
  return (
    <div className="composer" data-live="">
      {/* A region name like us-east-1 should not break at its hyphens */}
      <TypedPrompt text={prompt.replace("us-east-1", "us\u2011east\u20111")} from={6} />
      <div className="composer__foot">
        <Tools hidden />
        <CopyCode text={prompt} label="Copy prompt" />
      </div>
    </div>
  );
}
