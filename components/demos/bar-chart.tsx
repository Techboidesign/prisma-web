import { BarChart } from "@/components/ui/bar-chart";

export default function BarChartDemo() {
  return (
    <div className="example__wide">
      <BarChart
        label="Prisma ORM is faster in four example queries"
        series={["Prisma ORM", "Other ORM"]}
        groups={[
          [30, 62],
          [42, 80],
          [24, 55],
          [50, 96],
        ]}
      />
    </div>
  );
}
