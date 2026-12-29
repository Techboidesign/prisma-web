import { Badge } from "@/components/ui/badge";

export default function BadgeDemo() {
  return (
    <>
      <Badge tone="good">Operational</Badge>
      <Badge tone="warning">Degraded</Badge>
      <Badge tone="error">Down</Badge>
      <Badge>Paused</Badge>
    </>
  );
}
