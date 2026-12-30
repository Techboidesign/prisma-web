import { vars } from "@/lib/cx";
import { ComputeMachine, Label } from "../illustrations/compute-machine";
import { Database, Illustration, Shine } from "../illustrations/database";
import { createFloor } from "../illustrations/isometric";

// The picture in the header of a product page, for the looks that set words left and a picture right.
// One drawing per product. Blueprint shows its lines and names, Dot matrix and Grain see it through a mask (styles/looks.css)
const CENTER = 232;
const { at, Box, Flat, Sign } = createFloor(CENTER);

const DISC = { width: 132, height: 26, gap: 44, bottom: 274 };
const LAYERS = ["Standard SQL", "Connection pooling", "Extensions", "Automated backups"];

const PostgresLayers = () => (
  <Illustration width={478} height={324} className="machine">
    {LAYERS.map((name, i) => {
      const right = i % 2 === 1;
      return (
        <Label
          x={CENTER + (right ? 60 : -60)}
          y={DISC.bottom - DISC.height / 2 - i * DISC.gap}
          to={right ? 332 : 132}
          name={name}
          step={8 + i}
          key={name}
        />
      );
    })}
    <Database x={CENTER} y={DISC.bottom} width={DISC.width} discs={4} discHeight={DISC.height} gap={DISC.gap} lit />
    <Shine x={CENTER} y={56} size={50} step={7} />
  </Illustration>
);

const SCHEMA = 92;
const CLIENT = 172;
const STORE = 262;
const FEET = [
  [-52, 52],
  [52, -52],
];

/** Dashed lines down from the left and right corner of a sheet, to the one below. */
const Legs = ({ from, to }: { from: number; to: number }) =>
  FEET.map(([x, y]) => (
    <path className="illo__line illo__line--dash flow" d={`M${at(x, y, from)}v${to - from}`} key={`${x} ${y}`} />
  ));

const OrmLayers = () => (
  <Illustration width={478} height={324} className="machine">
    <Label x={CENTER + 60} y={SCHEMA - 6} to={352} name="schema.prisma" step={10} />
    <Label x={CENTER - 60} y={CLIENT - 6} to={112} name="Prisma Client" step={11} />
    <Label x={CENTER + 60} y={STORE - 6} to={352} name="Your database" step={12} />
    <Box x={0} y={0} halfX={62} halfY={62} radius={10} z={STORE} height={9} step={1} className="iso__part--dark" />
    {[
      [-30, -30],
      [30, -30],
      [-30, 30],
      [30, 30],
    ].map(([x, y], i) => {
      const [cx, cy] = at(x, y, STORE - 7)
        .split(" ")
        .map(Number);
      return <Database x={cx} y={cy} width={34} discs={2} discHeight={8} gap={10} from={2 + i} base={false} key={i} />;
    })}
    <Legs from={CLIENT} to={STORE - 9} />
    <Box x={0} y={0} halfX={62} halfY={62} radius={10} z={CLIENT} height={14} step={6} className="iso__part--core" />
    <g className="pop" style={vars({ i: 8 })}>
      <Sign name="brackets-curly" x={24} y={24} z={CLIENT - 14} size={46} />
    </g>
    <Legs from={SCHEMA} to={CLIENT - 14} />
    <Box x={0} y={0} halfX={62} halfY={62} radius={10} z={SCHEMA} height={5} step={8} className="iso__part--dark" />
    <Flat x={0} y={0} z={SCHEMA - 5}>
      <g className="pop" style={vars({ i: 10 })}>
        <path className="machine__code machine__code--lit" d="M-44 -40H-24M-44 40H-38" />
        <path className="machine__code" d="M-16 -40H8M-34 -20H-14M-2 -20H16M-34 0H-10M-2 0H30M-34 20H-18M-2 20H12" />
      </g>
    </Flat>
  </Illustration>
);

const ART = { orm: OrmLayers, postgres: PostgresLayers, compute: ComputeMachine };

export function ProductArt({ product }: { product: keyof typeof ART }) {
  const Art = ART[product];
  return (
    <div className="look-art look-art--product" aria-hidden="true">
      <Art />
    </div>
  );
}
