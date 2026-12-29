import { Wire } from "@/components/ui/wire";

export default function TimelineDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={230}
        boxes={[
          [20, 0, 2, 230],
          [20, 0, 2, 120, "lit"],
          [8, 60, 26, 26, "lit", 6],
          [60, 62, 120, 12],
          [60, 84, 130, 7],
          [60, 98, 110, 7],
          [240, 40, 240, 110, "glow", 10],
          [8, 196, 26, 26, "", 6],
          [60, 198, 120, 12],
          [240, 186, 240, 44, "", 10],
        ]}
      />
    </div>
  );
}
