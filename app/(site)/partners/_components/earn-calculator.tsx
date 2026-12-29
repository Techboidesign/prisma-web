"use client";

import { useState, type ReactNode } from "react";

// What an affiliate earns on a number of workspaces on one plan. CSS can't turn the value of a slider into text.

const RATE = 0.15;
const money = (amount: number) => `$${Math.round(amount).toLocaleString("en-US")}`;

type EarnCalculatorProps = {
  /** Radio buttons whose values are plan prices per month. */
  planSwitch: ReactNode;
  initialPrice: number;
};

export function EarnCalculator({ planSwitch, initialPrice }: EarnCalculatorProps) {
  const [count, setCount] = useState(25);
  const [price, setPrice] = useState(initialPrice);
  const pays = count * price;
  const month = pays * RATE;
  const bill: [term: string, amount: number][] = [
    ["They pay per month", pays],
    ["You earn in a year", month * 12],
    ["You earn in three years", month * 36],
  ];

  return (
    <div className="calc reveal">
      <div className="calc__form">
        <div className="calc__field">
          <div className="calc__label">
            <label htmlFor="earn-count">Workspaces you refer</label>
            <output className="calc__value" htmlFor="earn-count">
              {count}
            </output>
          </div>
          <input
            className="range"
            type="range"
            id="earn-count"
            min={1}
            max={200}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
          />
          <p className="note">Paying customers who signed up through your link.</p>
        </div>
        <div className="calc__field" onChange={(event) => setPrice(Number((event.target as HTMLInputElement).value))}>
          <p className="calc__label">The plan they are on</p>
          {planSwitch}
          <p className="note">Plan price only. You also earn on what they use on top of it.</p>
        </div>
      </div>
      <div className="calc__result" aria-live="polite">
        <p className="small">You earn</p>
        <p className="plan__price">
          <span className="plan__amount">{money(month)}</span> /month
        </p>
        <dl className="calc__bill">
          {bill.map(([term, amount]) => (
            <div className="calc__line" key={term}>
              <dt>{term}</dt>
              <dd>{money(amount)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
