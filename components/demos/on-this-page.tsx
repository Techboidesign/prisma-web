import { Wire } from "@/components/ui/wire";

export default function OnThisPageDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={120}
        boxes={[
          [180, 12, 1, 96],
          [196, 16, 90, 8, "lit"],
          [196, 38, 110, 8],
          [210, 58, 80, 8],
          [210, 78, 96, 8],
          [196, 98, 70, 8],
        ]}
      />
    </div>
  );
}
