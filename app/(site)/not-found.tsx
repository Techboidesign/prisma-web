import { FieldCanvas } from "@/components/effects/canvas";
import { Button } from "@/components/ui/button";
import { vars } from "@/lib/cx";

export default function NotFound() {
  return (
    <section className="section hero hero--glow hero--full">
      <FieldCanvas kind="grid" />
      <div className="hero__body">
        <p className="eyebrow eyebrow--mono">404</p>
        <h1 className="display">No rows returned</h1>
        <p className="subtitle" style={vars({ i: 1 })}>
          This page does not exist, or it is not part of the prototype yet.
        </p>
        <div style={vars({ i: 2 })}>
          <Button to="home" size="lg">
            Back to the homepage
          </Button>
        </div>
      </div>
    </section>
  );
}
