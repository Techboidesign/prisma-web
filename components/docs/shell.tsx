import { CodeBlock } from "../ui/code-block";
import { Tabs } from "../ui/tabs";

const Terminal = ({ file, code }: { file: string; code: string }) => (
  <CodeBlock file={file} code={code} icon="terminal-window" />
);

type ShellProps = { file?: string } & (
  | { command: string }
  /** One command for each package manager. `name` has to be unique on the page. */
  | { commands: Record<string, string>; name: string }
);

/** Commands to run in a terminal. */
export function Shell({ file = "Terminal", ...props }: ShellProps) {
  if ("command" in props) return <Terminal file={file} code={props.command} />;
  const tabs = Object.entries(props.commands).map(([label, code]) => ({
    label,
    body: <Terminal file={file} code={code} />,
  }));
  return <Tabs name={props.name} tabs={tabs} className="tabs--shell" />;
}
