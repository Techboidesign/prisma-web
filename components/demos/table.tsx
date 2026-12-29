import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/data-table";

export default function TableDemo() {
  return (
    <DataTable
      columns={[{ title: "Database" }, { title: "Region" }, { title: "State" }, { title: "Queries", number: true }]}
      rows={[
        ["project-x", "us-east-1", <Badge tone="good">Running</Badge>, "132,540"],
        ["staging", "eu-west-3", <Badge tone="good">Running</Badge>, "8,112"],
        ["dev", "us-east-1", <Badge>Paused</Badge>, "0"],
      ]}
    />
  );
}
