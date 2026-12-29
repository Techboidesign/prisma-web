import { actions } from "./actions";
import { cards } from "./cards";
import { data } from "./data";
import { documentation } from "./documentation";
import { feedback } from "./feedback";
import { forms } from "./forms";
import { illustrations } from "./illustrations";
import { labelsAndPeople } from "./labels-and-people";
import { navigation } from "./navigation";
import { pageSections } from "./page-sections";
import type { ComponentGroup } from "./types";

/** In the order of the side menu. */
export const GROUPS: ComponentGroup[] = [
  actions,
  labelsAndPeople,
  navigation,
  forms,
  cards,
  data,
  feedback,
  pageSections,
  illustrations,
  documentation,
];
