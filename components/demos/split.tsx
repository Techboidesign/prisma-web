import { Wire } from "@/components/ui/wire";

export default function SplitDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={170}
        boxes={[
          [0, 50, 60, 8, "lit"],
          [0, 68, 180, 16],
          [0, 94, 190, 8],
          [0, 110, 160, 8],
          [0, 134, 80, 20, "", 5],
          [230, 8, 250, 154, "glow", 10],
        ]}
      />
    </div>
  );
}
