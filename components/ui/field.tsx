import { cloneElement, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

export const Form = ({ children }: { children: ReactNode }) => <div className="form">{children}</div>;

type FieldProps = {
  /** Unique on the page. It ties the label to the control. */
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** One control: Input, Textarea, Select or Slider. */
  children: ReactElement<{ id?: string }>;
};

/** A label, a control, and one line of help or one error. */
export function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <label className="field-label" htmlFor={id}>
      {label}
      {cloneElement(children, { id })}
      {hint && <span className="form__hint">{hint}</span>}
      {error && (
        <span className="form__error">
          <Icon name="warning-circle" />
          {error}
        </span>
      )}
    </label>
  );
}

/** `mono` is for keys, tokens and connection strings. */
export function Input({ mono, className, ...rest }: ComponentPropsWithoutRef<"input"> & { mono?: boolean }) {
  return <input className={cx("input", mono && "input--mono", className)} {...rest} />;
}

/** It grows while you type. */
export const Textarea = (props: ComponentPropsWithoutRef<"textarea">) => (
  <textarea className="input input--area" {...props} />
);

export const Select = ({ options, ...rest }: ComponentPropsWithoutRef<"select"> & { options: string[] }) => (
  <select className="select" {...rest}>
    {options.map((option) => (
      <option key={option}>{option}</option>
    ))}
  </select>
);

/** An input that suggests values and still takes others. `list` is the id of the suggestions. */
export function Combobox({
  list,
  options,
  ...rest
}: ComponentPropsWithoutRef<"input"> & { list: string; options: string[] }) {
  return (
    <>
      <Input list={list} {...rest} />
      <datalist id={list}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </datalist>
    </>
  );
}

export const Slider = (props: ComponentPropsWithoutRef<"input">) => <input className="range" type="range" {...props} />;
