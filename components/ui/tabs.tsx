import { Fragment, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

export type Tab = { label: ReactNode; body: ReactNode; icon?: string };

/** Tabs made of radio buttons: they work with the keyboard and without JavaScript. `name` has to be unique on the page. */
export function Tabs({ name, tabs, className }: { name: string; tabs: Tab[]; className?: string }) {
  return (
    <div className={cx("tabs", className)}>
      {tabs.map((_, i) => (
        <input
          className="tabs__input"
          type="radio"
          name={name}
          id={`${name}-${i}`}
          value={i}
          defaultChecked={i === 0}
          key={i}
        />
      ))}
      <div className="tabs__list">
        {tabs.map(({ label, icon }, i) => (
          <label className="tabs__tab" htmlFor={`${name}-${i}`} data-tab={i} key={i}>
            {icon && <Icon name={icon} />}
            {label}
          </label>
        ))}
      </div>
      {tabs.map(({ body }, i) => (
        <div className="tabs__panel" data-panel={i} key={i}>
          {body}
        </div>
      ))}
    </div>
  );
}

type SegmentedControlProps = {
  name: string;
  options: [value: string, label: ReactNode][];
  label: string;
  className?: string;
};

/** A choice between a few options, next to each other. */
export function SegmentedControl({ name, options, label, className }: SegmentedControlProps) {
  return (
    <fieldset className={cx("segmented-control", className)}>
      <legend className="visually-hidden">{label}</legend>
      {options.map(([value, text], i) => (
        <Fragment key={value}>
          <input
            className="segmented-control__input"
            type="radio"
            name={name}
            id={`${name}-${value}`}
            value={value}
            defaultChecked={i === 0}
          />
          <label className="segmented-control__option" htmlFor={`${name}-${value}`}>
            {text}
          </label>
        </Fragment>
      ))}
    </fieldset>
  );
}
