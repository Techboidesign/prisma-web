import { Fragment, type ReactNode } from "react";
import { DocHeading, DocText } from "@/components/docs/doc-content";
import { Icon } from "@/components/ui/icon";
import { SiteLink } from "@/components/ui/site-link";
import type { ComponentEntry } from "@/content/catalog/types";
import { SITE_PAGES, systemHref } from "@/content/design-system";
import usedOn from "@/content/used-on.json";
import { demoComponent, demoSource } from "@/lib/demo-source";
import { sentences } from "../_lib/text";
import { Article } from "./article";
import { Example } from "./example";
import { Code, SpecTable } from "./spec-table";

/** Where the class is used, from the built pages (see scripts/used-on.mjs). */
function UsedOn({ className }: { className: string }) {
  const pages: string[] = (usedOn as Record<string, string[]>)[className] ?? [];
  if (pages.length > 8) return "Every page";
  if (pages.length === 0) return "Ready to use";
  return pages.map((id, i) => {
    const page = SITE_PAGES.find((candidate) => candidate.id === id)!;
    return (
      <Fragment key={id}>
        {i > 0 && ", "}
        <SiteLink className="link" to={page.id}>
          {id === "stack" ? "Next.js" : page.name.replace(/^Prisma | Server$/g, "")}
        </SiteLink>
      </Fragment>
    );
  });
}

function Facts({ entry }: { entry: ComponentEntry }) {
  const component = entry.react ?? demoComponent(entry.demo, entry.name);
  const facts: [term: string, value: ReactNode][] = [
    [
      "Component",
      component && (
        <>
          <code>{component.name}</code> {component.file}
        </>
      ),
    ],
    ["Class", <code key="class">.{entry.className}</code>],
    ["Figma", entry.figma],
    ["Origin", entry.origin === "eclipse" ? "Eclipse" : "Made for the site"],
    ["Used on", <UsedOn className={entry.className} key="used" />],
  ];
  return (
    <dl className="facts">
      {facts
        .filter(([, value]) => value)
        .map(([term, value]) => (
          <div className="facts__item" key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
    </dl>
  );
}

type AdviceProps = { title: string; tone: "do" | "dont"; icon: string; mark: string; items: string[] };

function Advice({ title, tone, icon, mark, items }: AdviceProps) {
  return (
    <div className={`advice advice--${tone}`}>
      <h3 className="advice__title">
        <Icon name={icon} />
        {title}
      </h3>
      <ul className="advice__list">
        {items.map((item) => (
          <li className="advice__item" key={item}>
            <Icon name={mark} />
            <span>{item}.</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function ComponentPage({ entry, group }: { entry: ComponentEntry; group: string }) {
  const { default: Demo } = await import(`@/components/demos/${entry.demo}`);
  const [lead, ...rest] = sentences(entry.lead);
  const details = entry.details ?? rest.join(" ");
  const { variants } = entry;
  const toc = ["When to use", "Example", ...(variants ? [variants.title] : []), "Related"];

  return (
    <Article group={group} name={entry.name} lead={lead} meta={<Facts entry={entry} />} toc={toc}>
      <DocHeading>When to use</DocHeading>
      <div className="advices">
        <Advice title="Use it for" tone="do" icon="check-circle" mark="check" items={entry.use} />
        <Advice title="Avoid when" tone="dont" icon="x-circle" mark="x" items={entry.avoid} />
      </div>
      <DocHeading>Example</DocHeading>
      {details && <DocText>{details}</DocText>}
      <Example big file={`components/demos/${entry.demo}.tsx`} code={demoSource(entry.demo)}>
        <Demo />
      </Example>
      {variants && (
        <>
          <DocHeading>{variants.title}</DocHeading>
          <SpecTable head={["Name", "When"]} rows={variants.rows.map(([name, when]) => [<Code>{name}</Code>, when])} />
        </>
      )}
      <DocHeading>Related</DocHeading>
      <ul className="related">
        {entry.related.map((name) => (
          <li key={name}>
            <SiteLink className="related__link" to={systemHref(name)}>
              <Icon name="arrow-right" />
              {name}
            </SiteLink>
          </li>
        ))}
      </ul>
    </Article>
  );
}
