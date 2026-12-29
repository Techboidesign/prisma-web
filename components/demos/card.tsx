import { Card } from "@/components/ui/card";

export default function CardDemo() {
  return (
    <Card title="Dev and test" icon="flask" reveal={false}>
      Schema changes reflect instantly in your code.
    </Card>
  );
}
