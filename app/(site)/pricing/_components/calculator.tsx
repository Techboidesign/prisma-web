"use client";

import { useState, type ReactNode } from "react";
import { cx } from "@/lib/cx";
import { APPS, estimate, PLANS, scale, type AppKind } from "@/lib/pricing";

const money = (dollars: number) => `$${Math.round(dollars).toLocaleString("en-US")}`;
const count = (millions: number) => (millions < 1 ? `${Math.round(millions * 1000)}K` : `${millions}M`);
const usageCost = (dollars: number) => (dollars === 0 ? "Included" : dollars < 1 ? "Under $1" : money(dollars));

type SliderProps = {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  output: string;
  help: string;
  disabled?: boolean;
};

function Slider({ id, label, value, onChange, output, help, disabled }: SliderProps) {
  return (
    <div className="calc__field">
      <div className="calc__label">
        <label htmlFor={`calc-${id}`}>{label}</label>
        <output className="calc__value" htmlFor={`calc-${id}`}>
          {output}
        </output>
      </div>
      <input
        className="range"
        type="range"
        id={`calc-${id}`}
        min={0}
        max={100}
        step={1}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <p className="note">{help}</p>
    </div>
  );
}

/** A monthly estimate from the kind of app and three sliders. `appSwitch` is the radio group named calc-app. */
export function Calculator({ appSwitch }: { appSwitch: ReactNode }) {
  const [app, setApp] = useState<AppKind>("web");
  const [requestsAt, setRequestsAt] = useState(46);
  const [operationsAt, setOperationsAt] = useState(46);
  const [storageAt, setStorageAt] = useState(30);

  const usage = {
    app,
    requests: scale.requests(requestsAt),
    operations: scale.operations(operationsAt),
    storage: scale.storage(storageAt),
  };
  const { bills, best } = estimate(usage);
  const lines = [
    ["Plan", money(PLANS[best].price)],
    ["Prisma Compute", usageCost(bills[best].compute)],
    ["Prisma Postgres", usageCost(bills[best].postgres)],
  ];

  return (
    <div className="calc reveal">
      <div className="calc__form">
        <div className="calc__field" onChange={(event) => setApp((event.target as HTMLInputElement).value as AppKind)}>
          <p className="calc__label">What are you building?</p>
          {appSwitch}
          <p className="note">{APPS[app].hint}</p>
        </div>
        <Slider
          id="requests"
          label="Requests per month"
          value={requestsAt}
          onChange={setRequestsAt}
          output={count(usage.requests)}
          help="Visits and API calls that reach your app on Prisma Compute."
          disabled={app === "none"}
        />
        <Slider
          id="ops"
          label="Database operations per month"
          value={operationsAt}
          onChange={setOperationsAt}
          output={count(usage.operations)}
          help="Every query your app sends to the database."
        />
        <Slider
          id="storage"
          label="Database storage"
          value={storageAt}
          onChange={setStorageAt}
          output={`${usage.storage} GB`}
          help="Total size of all your databases."
        />
      </div>
      <div className="calc__result" aria-live="polite">
        <p className="small">Best plan for you</p>
        <p className="calc__plan">{PLANS[best].name}</p>
        <p className="plan__price">
          <span className="plan__amount">{money(bills[best].total)}</span> /month
        </p>
        <dl className="calc__bill">
          {lines.map(([name, cost]) => (
            <div className="calc__line" key={name}>
              <dt>{name}</dt>
              <dd>{cost}</dd>
            </div>
          ))}
        </dl>
        <p className="small calc__others">On every plan</p>
        <ul className="calc__plans">
          {PLANS.map(({ name }, i) => (
            <li className={cx("calc__option", i === best && "is-best")} key={name}>
              <span>{name}</span>
              <span>{bills[i].total === Infinity ? "Over the limit" : money(bills[i].total)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
