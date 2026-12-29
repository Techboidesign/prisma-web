import { customerStories, type CustomerStory } from "@/content/customers";
import { cx } from "@/lib/cx";
import { href, isExternal } from "@/lib/links";
import { CompanyLogo } from "../ui/company-logo";
import { Icon } from "../ui/icon";
import { SiteLink } from "../ui/site-link";

/** One customer story. The lead one is larger and stands first. */
export function Story({ story, lead }: { story: CustomerStory; lead?: boolean }) {
  const { company, fact, icon, title, summary, to } = story;
  const Heading = lead ? "h2" : "h3";
  const external = to !== null && isExternal(href(to));
  return (
    <article className={cx("story reveal", lead && "story--lead")}>
      <div className="story__stage">
        <CompanyLogo name={company} scale={lead ? 0.62 : 0.42} />
        <p className="story__fact">
          <Icon name={icon} />
          {fact}
        </p>
      </div>
      <div className="story__body">
        <Heading className={cx("heading", lead && "heading--lg")}>
          <SiteLink className="feed__link" to={to}>
            {title}
          </SiteLink>
        </Heading>
        <p className={lead ? "copy" : "small"}>{summary}</p>
        <p className="story__more">
          Read the story <Icon name={external ? "arrow-up-right" : "arrow-right"} />
        </p>
      </div>
    </article>
  );
}

/** Two stories as they stand in the grid, for the design system. */
export function StorySample() {
  return customerStories.slice(1, 3).map((story) => <Story story={story} key={story.company} />);
}
