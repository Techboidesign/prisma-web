import { Fragment } from "react";
import { Illustration } from "@/components/illustrations/database";
import { vars } from "@/lib/cx";

// The schema visualizer: one box per table, wires for the relations

type Field = [name: string, type: string, key?: "key"];
type Entity = { name: string; x: number; y: number; fields: Field[] };
type Wire = { path: string; step: number; label: string; x: number; y: number };

const ENTITIES: Entity[] = [
  {
    name: "project",
    x: 20,
    y: 22,
    fields: [
      ["id", "uuid", "key"],
      ["name", "text"],
      ["slug", "text"],
      ["orgId", "uuid", "key"],
    ],
  },
  {
    name: "task",
    x: 184,
    y: 22,
    fields: [
      ["id", "uuid", "key"],
      ["title", "text"],
      ["status", "text"],
    ],
  },
  {
    name: "comment",
    x: 348,
    y: 22,
    fields: [
      ["id", "uuid", "key"],
      ["body", "text"],
      ["taskId", "uuid", "key"],
      ["authorId", "uuid", "key"],
    ],
  },
  {
    name: "task_tag",
    x: 184,
    y: 180,
    fields: [
      ["taskId", "uuid", "key"],
      ["tagId", "uuid", "key"],
    ],
  },
  {
    name: "milestone",
    x: 20,
    y: 180,
    fields: [
      ["id", "uuid", "key"],
      ["title", "text"],
      ["dueAt", "date"],
    ],
  },
  {
    name: "tag",
    x: 348,
    y: 180,
    fields: [
      ["id", "uuid", "key"],
      ["label", "text"],
    ],
  },
];

const WIRES: Wire[] = [
  { path: "M152 74H184", step: 3, label: "1:n", x: 176, y: 66 },
  { path: "M316 74H348", step: 7, label: "1:n", x: 340, y: 66 },
  { path: "M250 115v65", step: 5, label: "1:n", x: 272, y: 152 },
  { path: "M86 136v44", step: 9, label: "1:n", x: 108, y: 162 },
  { path: "M316 232H348", step: 11, label: "1:n", x: 340, y: 224 },
];

const EntityBox = ({ name, x, y, fields, step }: Entity & { step: number }) => (
  <g className="pop" style={vars({ i: step })}>
    <rect className="erd__box" x={x} y={y} width="132" height={30 + fields.length * 21} rx="6" />
    <path className="erd__rule" d={`M${x} ${y + 26}h132`} />
    <text className="erd__name" x={x + 12} y={y + 17}>
      {name}
    </text>
    {fields.map(([field, type, key], i) => (
      <Fragment key={field}>
        <text className={key ? "erd__field erd__field--key" : "erd__field"} x={x + 12} y={y + 43 + i * 21}>
          {field}
        </text>
        <text className="erd__type" x={x + 120} y={y + 43 + i * 21}>
          {type}
        </text>
      </Fragment>
    ))}
  </g>
);

export function SchemaCanvas() {
  return (
    <div className="erd">
      <Illustration
        width={500}
        height={290}
        label="A schema on one canvas: project, task, comment, milestone, task_tag and tag, joined by their relations"
      >
        {WIRES.map(({ path, step, label, x, y }) => (
          <Fragment key={path}>
            <path className="erd__wire wipe-line" pathLength="1" style={vars({ i: step })} d={path} />
            <text className="erd__type pop" style={vars({ i: step + 3 })} x={x} y={y}>
              {label}
            </text>
          </Fragment>
        ))}
        {ENTITIES.map((entity, i) => (
          <EntityBox {...entity} step={i * 2} key={entity.name} />
        ))}
      </Illustration>
    </div>
  );
}
