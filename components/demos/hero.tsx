import { Wire } from "@/components/ui/wire";

export default function HeroDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={220}
        boxes={[
          [0, 0, 480, 220, "glow", 8],
          [205, 44, 70, 8, "lit"],
          [110, 64, 260, 20],
          [150, 92, 180, 20],
          [140, 126, 200, 8],
          [165, 142, 150, 8],
          [160, 170, 76, 24, "lit", 5],
          [244, 170, 76, 24, "", 5],
        ]}
      />
    </div>
  );
}
