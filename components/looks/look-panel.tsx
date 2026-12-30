import { ComputeMachine } from "../illustrations/compute-machine";
import { Icon } from "../ui/icon";
import { LookSwitcher } from "./look-switcher";
import { lookScript } from "./looks";

/** Applies the saved look while the page is still being read by the browser. Belongs at the top of every page with a LookPanel. */
export const LookScript = () => <script dangerouslySetInnerHTML={{ __html: lookScript }} />;

/** The extra picture that only the Blueprint look shows, in the hero. */
export const BlueprintArt = () => (
  <div className="look-art look-art--blueprint" aria-hidden="true">
    <ComputeMachine />
  </div>
);

export function LookPanel() {
  const icons = {
    previous: <Icon name="caret-left" />,
    next: <Icon name="caret-right" />,
    adjust: <Icon name="sliders-horizontal" />,
  };
  return <LookSwitcher icons={icons} />;
}
