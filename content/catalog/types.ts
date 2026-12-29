import type { ReactNode } from "react";

export type ComponentEntry = {
  name: string;
  /** File in components/demos. The page shows the demo and its source, so the two can't drift apart. */
  demo: string;
  /** Block name in the CSS. */
  className: string;
  /** Name of the component in the Figma file, when it has one there. */
  figma?: string;
  origin: "eclipse" | "site";
  /** The React component, when the demo only draws it. Otherwise the page reads it from the imports of the demo. */
  react?: { name: string; file: string };
  /** First sentence is the lead, the rest goes above the example. */
  lead: string;
  /** Takes the place of that rest when it needs markup. */
  details?: ReactNode;
  variants?: { title: "Variants" | "Settings"; rows: [name: string, when: ReactNode][] };
  use: string[];
  avoid: string[];
  related: string[];
  /** The small copy on the overview: how far it is scaled down and how wide it is in rem. `demo` names another demo file to show there. */
  preview: { scale: number; width?: number; demo?: string; full?: boolean };
};

export type ComponentGroup = { title: string; icon: string; components: ComponentEntry[] };
