import { Fragment, type ReactNode } from "react";
import { CopyButton } from "./copy-button";
import { Icon } from "./icon";

const SYNTAX =
  /(\/\/[^\n]*|^#[^\n]*)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|\b(import|from|export|const|let|async|await|function|return|default|new|type|model|datasource|generator|enum|SELECT|FROM|WHERE|ORDER BY|LIMIT|JOIN|ON|DESC|INNER|true|false)\b|(\b[a-zA-Z]\w*)(?=\()|(@@?\w+)/gm;

/** Colours for short code samples. */
export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(SYNTAX)) {
    const [text, comment, string, keyword] = match;
    const kind = comment ? "dim" : string ? "str" : keyword ? "key" : "fn";
    if (match.index > last) out.push(<Fragment key={last}>{code.slice(last, match.index)}</Fragment>);
    out.push(
      <span className={`t-${kind}`} key={`t${match.index}`}>
        {text}
      </span>,
    );
    last = match.index + text.length;
  }
  if (last < code.length) out.push(<Fragment key={last}>{code.slice(last)}</Fragment>);
  return out;
}

type CodeBlockProps = {
  file: string;
  code: string;
  icon?: string;
  copy?: boolean;
  /** Your own colouring, in place of the automatic one. */
  children?: ReactNode;
};

export function CodeBlock({ file, code, icon = "file-code", copy = true, children }: CodeBlockProps) {
  return (
    <div className="codeblock">
      <div className="codeblock__head">
        <Icon name={icon} />
        <span>{file}</span>
        {copy && <CopyCode text={code} />}
      </div>
      <pre className="codeblock__code" tabIndex={0}>
        <code>{children ?? highlight(code)}</code>
      </pre>
    </div>
  );
}

/** The small copy button: an icon that turns into a check mark, and a word. */
export function CopyCode({ text, label = "Copy" }: { text: string; label?: string }) {
  return (
    <CopyButton className="copy-button" text={text}>
      <CopyIcons />
      {label}
    </CopyButton>
  );
}

export function CopyIcons() {
  return (
    <>
      <span className="copy-button__idle">
        <Icon name="copy" />
      </span>
      <span className="copy-button__done">
        <Icon name="check" />
      </span>
    </>
  );
}
