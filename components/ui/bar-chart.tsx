import { vars } from "@/lib/cx";

type BarChartProps = {
  /** What the picture says, for screen readers. */
  label: string;
  /** The lit series and the one it is compared with. */
  series: [lit: string, other: string];
  /** One pair of values per group, in percent of the height. */
  groups: [lit: number, other: number][];
};

export function BarChart({ label, series: [lit, other], groups }: BarChartProps) {
  return (
    <figure className="bars" data-live="">
      <div className="bars__plot" role="img" aria-label={label}>
        {groups.map(([first, second], i) => (
          <div className="bars__group" key={i}>
            <span className="bars__bar bars__bar--lit" style={vars({ v: first, i: i * 2 })} />
            <span className="bars__bar" style={vars({ v: second, i: i * 2 + 1 })} />
          </div>
        ))}
      </div>
      <figcaption className="bars__legend">
        <span className="bars__key bars__key--lit">{lit}</span>
        <span className="bars__key">{other}</span>
      </figcaption>
    </figure>
  );
}
