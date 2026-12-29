import world from "@/lib/art/world.json";
import { cx, vars } from "@/lib/cx";
import { Illustration } from "../illustrations/database";
import { Live } from "../illustrations/frame";
import { Icon } from "../ui/icon";

// The world, drawn as dots. The lit band is where the team works: UTC -8 to UTC +3
const LAND = world as [y: number, columns: number[]][];
type Point = [x: number, y: number];

const at = (latitude: number, longitude: number): Point => [
  Number(((longitude + 168) * 1.5).toFixed(1)),
  Number(((78 - latitude) * 1.8).toFixed(1)),
];
const WEST = at(0, -127.5)[0];
const EAST = at(0, 52.5)[0];

const HOMES = [at(38, -122), at(19, -99), at(44, -79), at(-23, -47), at(39, -9), at(52, 13), at(0, 37), at(-33, 19)];
const LINKS = [[0, 2], [1, 2], [2, 4], [2, 5], [3, 4], [3, 7], [4, 5], [5, 6], [6, 7]]; // prettier-ignore
const PEOPLE = [
  { home: 0, icon: "house" },
  { home: 5, icon: "laptop" },
  { home: 3, icon: "coffee" },
];
const ZONES = [
  { longitude: -120, zone: "UTC -8", time: "08:00" },
  { longitude: 0, zone: "UTC", time: "16:00" },
  { longitude: 45, zone: "UTC +3", time: "19:00" },
];

// The map box is 522 by 240, HTML pins on top of it are placed in percent
const percentX = (x: number) => `${(x / 5.22).toFixed(2)}%`;
const percentY = (y: number) => `${(y / 2.4).toFixed(2)}%`;

function Dots({ inBand }: { inBand: boolean }) {
  const path = LAND.map(([y, columns]) =>
    columns
      .filter((x) => (x > WEST && x < EAST) === inBand)
      .map((x) => `M${x} ${y}h0`)
      .join(""),
  ).join("");
  return <path className={cx("world__land", inBand && "world__land--on")} d={path} />;
}

/** An arc between two homes, with a light that travels along it. */
function Link({ from, to, index }: { from: Point; to: Point; index: number }) {
  const distance = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const middleX = ((from[0] + to[0]) / 2).toFixed(1);
  const lift = ((from[1] + to[1]) / 2 - distance * 0.28).toFixed(1);
  const path = `M${from}Q${middleX} ${lift} ${to}`;
  return (
    <>
      <path className="world__link" pathLength="1" style={vars({ i: index + 3 })} d={path} />
      <path className="world__light" pathLength="100" style={vars({ i: index })} d={path} />
    </>
  );
}

export function WorldMap() {
  return (
    <Live>
      <div className="world">
        <div className="world__map">
          <span className="world__band" style={vars({ x: percentX(WEST), w: percentX(EAST - WEST) })} />
          <Illustration width={522} height={240}>
            <Dots inBand={false} />
            <Dots inBand />
            {LINKS.map(([a, b], i) => (
              <Link from={HOMES[a]} to={HOMES[b]} index={i} key={i} />
            ))}
            {HOMES.map(([x, y], i) => (
              <circle className="world__dot pop" style={vars({ i: i + 1 })} cx={x} cy={y} r="4" key={i} />
            ))}
          </Illustration>
          {PEOPLE.map(({ home, icon }, i) => (
            <span
              className="world__home icon-tile pop"
              style={vars({ i: i * 4 + 3, x: percentX(HOMES[home][0]), y: percentY(HOMES[home][1]) })}
              key={icon}
            >
              <Icon name={icon} />
            </span>
          ))}
        </div>
        <div className="world__zones">
          {ZONES.map(({ longitude, zone, time }, i) => (
            <p className="world__zone pop" style={vars({ i: i * 3 + 4, x: percentX(at(0, longitude)[0]) })} key={zone}>
              <span>{zone}</span>
              <strong>{time}</strong>
            </p>
          ))}
        </div>
      </div>
    </Live>
  );
}
