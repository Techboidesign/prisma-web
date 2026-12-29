import { DocHeading, DocText } from "@/components/docs/doc-content";
import { Icon } from "@/components/ui/icon";
import { vars } from "@/lib/cx";

export const toc = ["Files", "Add a page", "Browser support"];

const FILES: [name: string, depth: number, icon: string][] = [
  ["app, one folder for each page", 0, "folder-open"],
  ["(site)/pricing/page.tsx", 1, "file-tsx"],
  ["(orm) and (system), the two other layouts", 1, "folder"],
  ["components", 0, "folder-open"],
  ["ui, buttons, cards, tabs and other parts", 1, "folder"],
  ["sections, blocks that several pages share", 1, "folder"],
  ["layout, illustrations and effects", 1, "folder"],
  ["demos, one file for each component here", 1, "folder"],
  ["content, posts, releases and this catalog", 0, "folder"],
  ["lib, links, helpers and canvas drawings", 0, "folder"],
  ["styles", 0, "folder-open"],
  ["theme.css, the tokens on Tailwind's scale", 1, "file-css"],
  ["components.css, what the pages are made of", 1, "file-css"],
  ["public, fonts and images", 0, "folder"],
];

const STEPS: [title: string, text: string][] = [
  [
    "Copy a page that is close to what you need",
    "Add app/(site)/your-page/page.tsx. The layout brings header and footer. Change the title and description in its metadata.",
  ],
  [
    "Build it from components",
    "Hero, sections, a closing. If a block is missing, add it to components/sections and style it on Tailwind's scale: --spacing(4), the md and lg breakpoints, colour tokens only.",
  ],
  [
    "Set the accent",
    'Nothing to do, unless the page is about Prisma ORM. Then put it in app/(orm), which sets data-product="orm".',
  ],
  ["Link it", "Add its name to lib/links.ts, then to the menu and footer. A link to null stays visible and faded."],
  [
    "Check it",
    "320, 375, 768, 1024 and 1440 pixels, dark and light, keyboard only, and with reduced motion. Then run npm test and npm run build.",
  ],
];

export function Body() {
  return (
    <>
      <DocHeading>Files</DocHeading>
      <ul className="files">
        {FILES.map(([name, depth, icon]) => (
          <li className="files__item" style={vars({ depth })} key={name}>
            <Icon name={icon} />
            {name}
          </li>
        ))}
      </ul>
      <DocHeading>Add a page</DocHeading>
      <ol className="doc-steps">
        {STEPS.map(([title, text]) => (
          <li className="doc-steps__item" key={title}>
            <p className="heading heading--sm">{title}</p>
            <DocText>{text}</DocText>
          </li>
        ))}
      </ol>
      <DocHeading>Browser support</DocHeading>
      <DocText>
        The site works in current Chrome, Edge, Safari and Firefox. Scroll-driven timelines, animated accordions and
        page transitions are extras: a browser without them shows the finished state.
      </DocText>
    </>
  );
}
