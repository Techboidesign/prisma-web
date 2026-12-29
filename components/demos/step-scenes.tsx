import { DeployScene, IterateScene } from "@/components/illustrations/steps";

export default function StepScenesDemo() {
  return (
    <div className="example__wide">
      <div className="stories">
        <div className="card">
          <DeployScene />
        </div>
        <div className="card">
          <IterateScene />
        </div>
      </div>
    </div>
  );
}
