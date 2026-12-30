import { vars } from "@/lib/cx";
import { LogoMark } from "../layout/logo";
import { Database, Illustration } from "./database";
import { createFloor } from "./isometric";

// Prisma Compute as a machine, taken apart. From top to bottom: the lid, the four parts
// (AI agents, APIs, jobs and the Postgres database they share), and the board they plug into
const CENTER = 232;
const { at, Box, Flat, Sign } = createFloor(CENTER);

const LID = 82;
const PARTS = 208;
const BOARD = 246;
const SOCKET_TOP = BOARD - 9;
const Q = 28; // how far each part stands from the middle
const G = 22; // half the width of a part

export type LabelProps = { x: number; y: number; to: number; name: string; step: number; note?: string };

/** A name at the end of a line that points at a part. */
export function Label({ x, y, to, name, step, note }: LabelProps) {
  const left = to < x;
  const textX = to + (left ? -7 : 7);
  return (
    <g className={left ? "machine__label pop machine__label--left" : "machine__label pop"} style={vars({ i: step })}>
      <path className="machine__lead" d={`M${x} ${y}H${to}`} />
      <text className="machine__name" x={textX} y={y + 5}>
        {name}
      </text>
      {note && (
        <text className="machine__note" x={textX} y={y + 21}>
          {note}
        </text>
      )}
    </g>
  );
}

const Drop = ({ x, y, z, length }: { x: number; y: number; z: number; length: number }) => (
  <path className="illo__line illo__line--dash flow" d={`M${at(x, y, z)}v${length}`} />
);

const Legs = ({ x, y }: { x: number; y: number }) => (
  <>
    <Drop x={x - G} y={y + G} z={PARTS} length={SOCKET_TOP - PARTS} />
    <Drop x={x + G} y={y + G} z={PARTS} length={SOCKET_TOP - PARTS} />
    <Drop x={x + G} y={y - G} z={PARTS} length={SOCKET_TOP - PARTS} />
  </>
);

// The board: a socket for each part, and the traces between them
function Board() {
  const sockets = [[-Q, -Q], [Q, -Q], [-Q, Q], [Q, Q]]; // prettier-ignore
  return (
    <g className="machine__layer machine__layer--board" style={vars({ n: 0 })}>
      <ellipse className="base__glow" cx={CENTER} cy={BOARD + 14} rx="150" ry="70" />
      <Box x={0} y={0} halfX={64} halfY={64} radius={12} z={BOARD} height={9} step={1} className="iso__part--dark" />
      {sockets.map(([x, y]) => (
        <Flat x={x} y={y} z={SOCKET_TOP} key={`${x} ${y}`}>
          <rect className="machine__socket" x="-23" y="-23" width="46" height="46" rx="5" />
        </Flat>
      ))}
      <Flat x={0} y={0} z={SOCKET_TOP}>
        <path className="illo__line blink" d="M-5 -34H5M-5 -22H5M-5 22H5M-5 34H5M-34 -5V5M-22 -5V5M22 -5V5M34 -5V5" />
      </Flat>
    </g>
  );
}

// AI agents: a processor with pins. APIs: a box with ports. Jobs: cards in a rack. Postgres: the lit database
function Parts() {
  const databaseX = CENTER + 0.866 * 2 * Q;
  return (
    <g className="machine__layer machine__layer--parts" style={vars({ n: 1 })}>
      <Label x={CENTER - 6} y={PARTS - 47} to={96} name="AI agents" step={11} />
      <Label x={Number((CENTER - 0.866 * 70).toFixed(1))} y={PARTS - 9} to={96} name="APIs" step={12} />
      <Label x={databaseX} y={PARTS - 28} to={352} name="Prisma Postgres" step={13} note="same region" />
      <Label x={CENTER + 14} y={PARTS + 22} to={352} name="Jobs" step={14} />

      <Legs x={-Q} y={-Q} />
      {[-14, -5, 4, 13].map((pin) => (
        <path
          className="illo__line"
          d={`M${at(-Q + pin, -Q + G, PARTS - 3)}v7M${at(-Q + G, -Q + pin, PARTS - 3)}v7`}
          key={pin}
        />
      ))}
      <Box x={-Q} y={-Q} halfX={G} halfY={G} radius={5} z={PARTS} height={8} step={4} />
      <Box
        x={-Q}
        y={-Q}
        halfX={16}
        halfY={16}
        radius={4}
        z={PARTS - 8}
        height={3}
        step={5}
        className="iso__part--core"
      />
      <Sign name="robot" x={-Q} y={-Q} z={PARTS - 11} size={23} />

      <Legs x={-Q} y={Q} />
      <Box x={-Q} y={Q} halfX={G} halfY={G} radius={5} z={PARTS} height={18} step={6} />
      {[-13, 0, 13].map((port) => {
        const corner = (dx: number, dz: number) => at(-Q + port + dx, Q + G, PARTS - dz);
        return (
          <path
            className="machine__port"
            d={`M${corner(-4, 5)}L${corner(4, 5)}L${corner(4, 13)}L${corner(-4, 13)}z`}
            key={port}
          />
        );
      })}
      <Sign name="brackets-curly" x={-Q} y={Q} z={PARTS - 18} size={26} />

      <Drop x={Q} y={Q - G} z={PARTS} length={SOCKET_TOP - PARTS} />
      <Drop x={Q + G} y={Q - G} z={PARTS} length={SOCKET_TOP - PARTS} />
      <Database x={databaseX} y={PARTS + 3} width={50} discs={3} discHeight={11} gap={15} from={5} lit />

      <Legs x={Q} y={Q} />
      {[Q - 13, Q, Q + 13].map((y, i) => (
        <Box x={Q} y={y} halfX={G} halfY={3.4} radius={1.5} z={PARTS} height={24} step={8 + i} key={y} />
      ))}
    </g>
  );
}

function Lid() {
  return (
    <g className="machine__layer machine__layer--lid" style={vars({ n: 3 })} data-last="">
      <Label x={CENTER + 0.866 * 64} y={LID - 16} to={352} name="Prisma Compute" step={10} />
      <Box x={0} y={0} halfX={64} halfY={64} radius={12} z={LID} height={9} step={2} className="iso__part--dark" />
      <Flat x={0} y={0} z={LID - 9}>
        <g className="machine__logo">
          <LogoMark x={-21} y={-25} width={42} height={50} />
        </g>
      </Flat>
    </g>
  );
}

// Rings around it for the press. They get fainter with the distance and are gone before the picture ends
const WAVES = Array.from({ length: 10 }, (_, i) => 84 + i * 13 + i * i * 0.6);

export function ComputeMachine() {
  return (
    <Illustration
      width={478}
      height={324}
      className="machine"
      label="Prisma Compute taken apart: a lid, four parts for AI agents, APIs, jobs and Prisma Postgres, and the board they share"
    >
      <g className="machine__waves">
        {WAVES.map((r, i) => (
          <g
            transform={`translate(${CENTER} ${BOARD}) matrix(.866 .5 -.866 .5 0 0)`}
            opacity={(0.4 * (1 - i / WAVES.length) ** 1.6).toFixed(3)}
            key={r}
          >
            <rect
              className="wave"
              style={vars({ i })}
              x={-r}
              y={-r}
              width={2 * r}
              height={2 * r}
              rx={Math.round(r * 0.21)}
            />
          </g>
        ))}
      </g>
      {/* The label lines are drawn first, so every part covers the end of its own line */}
      <Board />
      <Parts />
      <Lid />
    </Illustration>
  );
}
