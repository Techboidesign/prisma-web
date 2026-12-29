import type { ComponentType } from "react";
import type { TextPageSlug } from "@/content/design-system";
import * as buildAPage from "./build-a-page";
import * as colours from "./colours";
import * as icons from "./icons";
import * as motion from "./motion";
import * as principles from "./principles";
import * as shapeAndLight from "./shape-and-light";
import * as spacingAndGrid from "./spacing-and-grid";
import * as typography from "./typography";

/** The guides and token pages: their level 2 headings and their body. */
export const TEXT_PAGES: Record<TextPageSlug, { toc: string[]; Body: ComponentType }> = {
  principles,
  "build-a-page": buildAPage,
  colours,
  typography,
  "spacing-and-grid": spacingAndGrid,
  "shape-and-light": shapeAndLight,
  icons,
  motion,
};
