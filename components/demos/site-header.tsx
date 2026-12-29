import { Wire } from "@/components/ui/wire";

export default function SiteHeaderDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={90}
        boxes={[
          [0, 16, 480, 48, "", 10],
          [16, 33, 60, 14, "lit"],
          [110, 36, 40, 8],
          [166, 36, 40, 8],
          [222, 36, 48, 8],
          [344, 30, 48, 20],
          [400, 30, 64, 20, "lit"],
        ]}
      />
    </div>
  );
}
