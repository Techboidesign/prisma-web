import { PrismCanvas } from "@/components/effects/canvas";

export default function PrismDemo() {
  return (
    <div className="example__wide">
      <div className="field-demos__item field-demos__item--tall">
        <PrismCanvas />
        <p className="field-demos__label">
          <code>data-prism</code>
          <span className="note">Drag me</span>
        </p>
      </div>
    </div>
  );
}
