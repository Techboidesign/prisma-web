import { PackageCard } from "@/components/sections/package-card";
import { packageKinds } from "@/content/ecosystem";

const [{ kind, icon, packages }] = packageKinds;

export default function PackageCardDemo() {
  return (
    <div className="example__wide">
      <div className="packages">
        {packages.slice(0, 2).map((item) => (
          <PackageCard item={item} kind={kind} icon={icon} key={item.name} />
        ))}
      </div>
    </div>
  );
}
