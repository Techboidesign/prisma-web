import { Fragment } from "react";
import { Illustration } from "@/components/illustrations/database";
import { vars } from "@/lib/cx";

// One schema on the left, everything the community makes from it on the right
const OUTPUTS = ["Zod schemas", "GraphQL API", "ER diagram", "tRPC routers", "API docs"];

export function SchemaArt() {
  return (
    <Illustration
      width={500}
      height={330}
      className="eco"
      label="One schema that turns into Zod schemas, a GraphQL API, a diagram, tRPC routers and docs"
    >
      <defs>
        <linearGradient id="eco-in">
          <stop className="cap__to" offset="0" />
          <stop className="cap__from" offset="1" />
        </linearGradient>
      </defs>
      {OUTPUTS.map((output, i) => {
        const y = 33 + i * 66;
        const path = `M150 165C240 165 230 ${y} 330 ${y}`;
        return (
          <Fragment key={output}>
            <path className="illo__line wipe-line" pathLength="1" style={vars({ i: 3 + i })} d={path} />
            <path className="illo__line illo__line--dash flow" d={path} />
            <g className="pop" style={vars({ i: 6 + i })}>
              <rect className="illo__box" x="330" y={y - 18} width="150" height="36" rx="6" />
              <text className="illo__text eco__text" x="405" y={y + 5}>
                {output}
              </text>
            </g>
          </Fragment>
        );
      })}
      <g className="pop" style={vars({ i: 1 })}>
        <rect className="illo__box illo__box--lit" x="10" y="141" width="150" height="48" rx="8" />
        <text className="illo__text illo__text--lit eco__text" x="85" y="170">
          schema.prisma
        </text>
      </g>
    </Illustration>
  );
}
