import { cx, vars } from "@/lib/cx";
import { Frame, Live } from "../illustrations/frame";
import { Icon } from "../ui/icon";

// One day on a line: work on the upper lane, life on the lower one
const DAY = [
  { icon: "video-camera", time: "10:00", name: "Engineering sync" },
  { icon: "headphones", time: "11:00", name: "Focus time" },
  { icon: "baby", time: "14:30", name: "Pick up kids", life: true },
  { icon: "users-three", time: "17:00", name: "Dev meeting" },
];

const Curve = ({ className }: { className: string }) => (
  <svg className={cx("day__line", className)} viewBox="0 0 400 100" preserveAspectRatio="none">
    <path d="M0 0H150C200 0 200 100 250 100C300 100 300 0 350 0H400" />
  </svg>
);

export function DayLine() {
  return (
    <Live>
      <Frame title="Today" icon="calendar-blank" meta="UTC +1">
        <div className="day">
          <Curve className="wipe" />
          <Curve className="day__line--light" />
          <ol className="day__stops">
            {DAY.map(({ icon, time, name, life }, i) => (
              <li
                className={cx("day__stop", life && "day__stop--life", "pop")}
                style={vars({ i: i * 3 + 1 })}
                key={time}
              >
                <span className="day__icon icon-tile">
                  <Icon name={icon} />
                </span>
                <span className="day__time">{time}</span>
                <span className="day__name">{name}</span>
              </li>
            ))}
          </ol>
        </div>
      </Frame>
    </Live>
  );
}
