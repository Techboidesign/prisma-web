import { Icon } from "@/components/ui/icon";
import { SiteLink } from "@/components/ui/site-link";

export default function LinkDemo() {
  return (
    <>
      <SiteLink className="link" to="docs">
        Learn more <Icon name="arrow-right" />
      </SiteLink>
      <SiteLink className="link" to="github">
        GitHub <Icon name="arrow-up-right" />
      </SiteLink>
    </>
  );
}
