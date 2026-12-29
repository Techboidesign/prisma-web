import { Wire } from "@/components/ui/wire";

export default function ClosingDemo() {
  return (
    <div className="example__wide">
      <Wire
        height={150}
        boxes={[
          [0, 0, 480, 150, "glow", 8],
          [130, 34, 220, 18],
          [160, 62, 160, 8],
          [160, 86, 76, 24, "lit", 5],
          [244, 86, 76, 24, "", 5],
          [190, 126, 100, 6],
        ]}
      />
    </div>
  );
}
