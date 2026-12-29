import { Fragment } from "react";
import { Frame, Live } from "@/components/illustrations/frame";
import { Icon } from "@/components/ui/icon";
import { cx, vars } from "@/lib/cx";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Level 0 to 4 per day, null is before the person signed up
const PEOPLE: { name: string; levels: (number | null)[]; runs: number }[] = [
  { name: "ada", levels: [3, 4, 2, 4, 4, 1, 2], runs: 214 },
  { name: "alan", levels: [1, 0, 0, 2, 0, 0, 0], runs: 12 },
  { name: "grace", levels: [null, 2, 3, 3, 4, 0, 1], runs: 131 },
  { name: "margaret", levels: [null, null, 4, 3, 4, 2, 3], runs: 186 },
  { name: "ken", levels: [null, null, null, 1, 0, 0, 0], runs: 3 },
  { name: "lin", levels: [null, null, null, null, 3, 1, 2], runs: 58 },
];

export function Signups() {
  return (
    <Live>
      <Frame title="Signups this week" icon="users" meta="6 new users">
        <div className="activity">
          <div className="activity__grid">
            <span />
            {DAYS.map((day) => (
              <span className="activity__day" key={day}>
                {day}
              </span>
            ))}
            <span className="activity__sum rows__side">Runs</span>
            {PEOPLE.map(({ name, levels, runs }, row) => {
              const signedUp = levels.findIndex((level) => level !== null);
              return (
                <Fragment key={name}>
                  <span className="activity__name">{name}</span>
                  {levels.map((level, day) => (
                    <span
                      className={cx(
                        "activity__cell pop",
                        level === null ? "activity__cell--before" : day === signedUp && "activity__cell--first",
                      )}
                      style={vars({ v: level ?? 0, i: row + day })}
                      key={day}
                    />
                  ))}
                  <span className="activity__sum">{runs}</span>
                </Fragment>
              );
            })}
          </div>
          <p className="activity__note row-in" style={vars({ i: 14 })}>
            <Icon name="sparkle" />
            <span>4 of 6 came back the day after they signed up. Alan and Ken did not.</span>
          </p>
        </div>
      </Frame>
    </Live>
  );
}
