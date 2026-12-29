import { Fragment } from "react";
import { vars } from "@/lib/cx";

/**
 * A prompt that types itself. The words are real text,
 * the letters shown one by one are a copy that screen readers skip.
 */
export function TypedPrompt({ text, from }: { text: string; from: number }) {
  // Words stay whole, so a line never breaks inside one
  let step = from;
  const words = text.split(" ").map((word) => [...word].map((letter) => ({ letter, step: step++ })));
  return (
    <p className="composer__text">
      <span className="visually-hidden">{text}</span>
      <span className="typed" aria-hidden="true">
        {words.map((letters, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="typed__word">
              {letters.map(({ letter, step }) => (
                <span className="typed__bit" style={vars({ i: step })} key={step}>
                  {letter}
                </span>
              ))}
            </span>
          </Fragment>
        ))}
        <span className="typed__caret" style={vars({ i: step })} />
      </span>
    </p>
  );
}
