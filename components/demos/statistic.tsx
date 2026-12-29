import { Stats } from "@/components/ui/stats";

export default function StatisticDemo() {
  return (
    <Stats
      items={[
        ["500K", "Monthly active developers"],
        ["45k+", "Stars on GitHub"],
      ]}
    />
  );
}
