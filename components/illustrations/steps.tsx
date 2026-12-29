import { Fragment, type ReactNode } from "react";
import { cx, vars } from "@/lib/cx";
import { Database, Glyph, Illustration } from "./database";
import { createFloor } from "./isometric";

// Define, Deploy, Iterate: the three steps of prisma.io, drawn as small isometric scenes.
// The app is a cube, the contract a sheet, the data a database
type Floor = ReturnType<typeof createFloor>;

type SceneTextProps = { x: number; y: number; step: number; children: ReactNode };
const SceneText = ({ x, y, step, children }: SceneTextProps) => (
  <text className="scene__text pop" style={vars({ i: step })} x={x} y={y}>
    {children}
  </text>
);

const Wire = ({ d, step }: { d: string; step: number }) => (
  <>
    <path className="scene__wire" pathLength="1" style={vars({ i: step })} d={d} />
    <path className="scene__light" pathLength="100" style={vars({ i: step })} d={d} />
  </>
);

// Lines of code on a sheet
type CodeLine = [x: number, y: number, length: number, lit?: boolean];
const Code = ({ lines, from }: { lines: CodeLine[]; from: number }) =>
  lines.map(([x, y, length, lit], i) => (
    <path
      className={cx("scene__code", lit && "scene__code--lit")}
      pathLength="1"
      style={vars({ i: from + i })}
      d={`M${x} ${y}h${length}`}
      key={i}
    />
  ));

function Scene({ viewBox, label, children }: { viewBox: string; label: string; children: ReactNode }) {
  return (
    <div className="scene" data-live="">
      <Illustration width={300} height={188} viewBox={viewBox} label={label}>
        {children}
      </Illustration>
    </div>
  );
}

const defineFloor = createFloor(142, 96);
const OUTPUTS: [y: number, name: string][] = [
  [-32, "ORM"],
  [0, "Migrations"],
  [32, "Data layer"],
];

export function DefineScene() {
  const { at, point, Box, Flat } = defineFloor;
  return (
    <Scene viewBox="0 -2 300 188" label="A contract that feeds the ORM, the migrations and the data layer">
      <ellipse className="base__glow" cx="112" cy="92" rx="130" ry="62" />
      {OUTPUTS.map(([y, name], i) => {
        const [x, top] = point(82, y, -3);
        return (
          <Fragment key={name}>
            <Wire d={`M${at(16, y, -3)}L${at(76, y, -3)}`} step={9 + i * 2} />
            <g className="pop" style={vars({ i: 12 + i * 2 })}>
              <ellipse className="scene__node" cx={x} cy={top} rx="8" ry="4.6" />
              <ellipse className="scene__core blink" style={vars({ i })} cx={x} cy={top} rx="3" ry="1.8" />
            </g>
            <SceneText x={x + 15} y={top + 4} step={13 + i * 2}>
              {name}
            </SceneText>
          </Fragment>
        );
      })}
      <Box x={-36} y={0} halfX={52} halfY={50} radius={7} z={0} height={8} step={0} />
      <Flat x={-36} y={0} z={-8}>
        <text className="scene__file scene__file--small pop" style={vars({ i: 2 })} x="-42" y="-28">
          contract.prisma
        </text>
        <Code
          lines={[[-40, -12, 34], [2, -12, 20], [-32, 2, 22], [-2, 2, 34, true], [-32, 16, 30], [6, 16, 18], [-40, 30, 12]]} // prettier-ignore
          from={3}
        />
      </Flat>
    </Scene>
  );
}

const APP_CODE: CodeLine[] = [[0, 0, 22], [0, 8, 30, true], [0, 16, 16]]; // prettier-ignore

function AppCube({ floor, x, step }: { floor: Floor; x: number; step: number }) {
  const { Box, Sign, Wall } = floor;
  return (
    <Box x={x} y={0} halfX={25} halfY={25} radius={4} z={0} height={42} step={step}>
      <Sign name="cpu" x={x} y={0} z={-42} size={26} />
      <Wall x={x - 17} y={25} z={-27}>
        <Code lines={APP_CODE} from={step + 3} />
      </Wall>
    </Box>
  );
}

function ContractSheet({ floor, x, step }: { floor: Floor; x: number; step: number }) {
  const { Box, Flat } = floor;
  return (
    <Box x={x} y={0} halfX={17} halfY={17} radius={3} z={0} height={5} step={step}>
      <Flat x={x} y={0} z={-5}>
        <Code
          lines={[
            [-10, -7, 20],
            [-10, 0, 14],
            [-10, 7, 18],
          ]}
          from={step + 1} /* prettier-ignore */
        />
      </Flat>
    </Box>
  );
}

const deployFloor = createFloor(180, 112);

export function DeployScene() {
  const { at, point, Flat } = deployFloor;
  const [x, y] = point(76, 0);
  return (
    <Scene viewBox="30 13 300 188" label="An app, its contract and its database in one region">
      <Flat x={0} y={0} z={0}>
        <rect className="scene__region flow" x="-112" y="-54" width="224" height="108" rx="10" />
        <text className="scene__file pop" style={vars({ i: 14 })} x="-98" y="45">
          one region
        </text>
      </Flat>
      <Wire d={`M${at(-42, 0, -3)}L${at(76, 0, -3)}`} step={9} />
      <AppCube floor={deployFloor} x={-70} step={2} />
      <ContractSheet floor={deployFloor} x={6} step={5} />
      <Database x={x} y={y + 6} width={50} discs={3} discHeight={12} gap={16} from={5} lit />
    </Scene>
  );
}

const iterateFloor = createFloor(190, 122);

type VersionProps = { x: number; step: number; turn?: string; fault?: boolean; className?: string };

function Version({ x, step, turn, fault, className }: VersionProps) {
  const { Box, Flat, Wall } = iterateFloor;
  return (
    <Box x={x} y={0} halfX={25} halfY={25} radius={4} z={0} height={42} step={step} className={className}>
      <Flat x={x} y={0} z={-42}>
        <g className={turn}>
          <Glyph name="arrows-clockwise" x={-13} y={-13} size={26} className="iso__sign" />
        </g>
      </Flat>
      <Wall x={x - 17} y={25} z={-27}>
        <path className="scene__code" d="M0 0h22M0 16h16" />
        <path className={cx("scene__code scene__code--lit", fault && "scene__code--fault")} d="M0 8h30" />
      </Wall>
    </Box>
  );
}

// The number counts on with every round of the loop
function VersionNames({ x, y, first }: { x: number; y: number; first: number }) {
  return [1, 2, 3, 0].map((offset, i) => (
    <text
      className={cx("scene__text scene__text--mid scene__version", !offset && "scene__version--first")}
      style={vars({ k: i })}
      x={x}
      y={y}
      key={offset}
    >
      v{first + offset}
    </text>
  ));
}

/** A loop without an end: the live version steps back, a new one lands with a fault, the arc brings the data over,
    the reload sign turns and the fault is gone. The last picture of a round is the first one of the next.
    Without motion it shows version one next to a sound version two. */
export function IterateScene() {
  const { at, point } = iterateFloor;
  const [dataX, dataY] = point(94, 0);
  const [fromX, fromY] = point(-100, 0, -46);
  const [toX, toY] = point(-24, 0, -48);
  const arc = `M${fromX} ${fromY}C${fromX + 8} ${fromY - 44} ${toX - 4} ${toY - 52} ${toX} ${toY}`;
  const [oldX, oldY] = point(-100, 25);
  const [newX, newY] = point(-24, 25);
  return (
    <Scene viewBox="38 2 300 188" label="Version one is replaced by a fixed version two, on the same database">
      <g className="scene__old">
        <Version x={-100} step={1} className="iso__part--ghost" />
      </g>
      <Wire d={`M${at(2, 0, -3)}L${at(94, 0, -3)}`} step={10} />
      <g className="scene__leaving">
        <Version x={-24} step={3} />
      </g>
      <g className="scene__new">
        <Version x={-24} step={3} turn="scene__turn" fault />
      </g>
      <ContractSheet floor={iterateFloor} x={42} step={6} />
      <Database x={dataX} y={dataY + 6} width={46} discs={3} discHeight={11} gap={15} from={6} lit />
      <path className="scene__arc" pathLength="1" d={arc} />
      <path className="scene__light scene__light--arc" pathLength="100" d={arc} />
      <VersionNames x={oldX - 6} y={oldY + 12} first={1} />
      <VersionNames x={newX - 6} y={newY + 12} first={2} />
    </Scene>
  );
}
