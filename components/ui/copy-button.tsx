"use client";

import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";

type CopyButtonProps = ComponentPropsWithoutRef<"button"> & { text: string };

/** Puts its text on the clipboard and shows a check mark for a moment. */
export function CopyButton({ text, className, children, ...rest }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // no access to the clipboard: the text is still on the page to select
    }
  };

  return (
    <button className={cx(className, copied && "is-copied")} type="button" onClick={copy} {...rest}>
      {children}
    </button>
  );
}
