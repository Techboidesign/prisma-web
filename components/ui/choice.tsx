import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ChoiceProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "children"> & { children: ReactNode };

const Choice = ({ children, ...input }: ComponentPropsWithoutRef<"input"> & { children: ReactNode }) => (
  <label className="choice">
    <input {...input} />
    {children}
  </label>
);

export const Checkbox = (props: ChoiceProps) => <Choice {...props} type="checkbox" className="choice__box" />;

export const Radio = (props: ChoiceProps) => (
  <Choice {...props} type="radio" className="choice__box choice__box--radio" />
);

/** A switch that works the moment you click it. */
export const Switch = (props: ChoiceProps) => <Choice {...props} type="checkbox" role="switch" className="switch" />;
