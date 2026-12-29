import { Banner } from "@/components/ui/banner";
import { Icon } from "@/components/ui/icon";
import { SiteLink } from "@/components/ui/site-link";

export default function BannerDemo() {
  return (
    <div className="example__wide">
      <Banner>
        Prisma Compute is open to everyone.
        <SiteLink to="compute" className="link">
          See what is new <Icon name="arrow-right" />
        </SiteLink>
      </Banner>
    </div>
  );
}
