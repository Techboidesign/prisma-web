import { FieldCanvas, type FieldKind } from "@/components/effects/canvas";

const fields: [kind: FieldKind, usedFor: string][] = [
  ["streaks", "Customers"],
  ["grid", "Product heroes and closings"],
  ["dots", "About, Support"],
  ["code", "MCP"],
];

export default function MovingBackgroundsDemo() {
  return (
    <div className="example__wide">
      <div className="field-demos">
        {fields.map(([kind, usedFor]) => (
          <div className="field-demos__item" key={kind}>
            <FieldCanvas kind={kind} />
            <p className="field-demos__label">
              <code>{kind}</code>
              <span className="note">{usedFor}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
