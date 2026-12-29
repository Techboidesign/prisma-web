import { CodeBlock } from "@/components/ui/code-block";

export default function CodeBlockDemo() {
  return (
    <div className="example__wide">
      <CodeBlock file="Terminal" code="npx create-db@latest" icon="terminal-window" />
    </div>
  );
}
