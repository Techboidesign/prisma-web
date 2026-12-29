import type { ReactNode } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import { Icon } from "@/components/ui/icon";

type ExampleProps = { children: ReactNode; file: string; code: string; big?: boolean };

/** The thing itself, and the React code for it under a toggle. */
export function Example({ children, file, code, big }: ExampleProps) {
  return (
    <div className={big ? "example example--big" : "example"}>
      <div className="example__stage">{children}</div>
      <details className="example__code">
        <summary className="example__toggle">
          <Icon name="code" />
          React
          <Icon name="caret-down" />
        </summary>
        <CodeBlock file={file} code={code} />
      </details>
    </div>
  );
}
