import { Database, Illustration } from "@/components/illustrations/database";

export default function DatabaseDemo() {
  return (
    <div className="example__wide" data-live="">
      <Illustration width={420} height={170}>
        <Database x={80} y={130} discs={2} gap={20} />
        <Database x={210} y={130} discs={3} gap={20} from={2} />
        <Database x={340} y={130} discs={4} gap={20} from={4} lit />
      </Illustration>
    </div>
  );
}
