import { Wire, type WireBox } from "@/components/ui/wire";

const rows: WireBox[] = [0, 1, 2].flatMap((row): WireBox[] => [
  [0, 44 + row * 28, 90, 8],
  [156, 42 + row * 28, 14, 12],
  [246, 42 + row * 28, 14, 12, "lit"],
  [336, 42 + row * 28, 14, 12],
  [426, 42 + row * 28, 14, 12],
]);

export default function CompareTableDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={130}
        boxes={[
          [0, 8, 480, 24],
          [140, 14, 50, 10],
          [230, 14, 50, 10, "lit"],
          [320, 14, 50, 10],
          [410, 14, 50, 10],
          ...rows,
        ]}
      />
    </div>
  );
}
