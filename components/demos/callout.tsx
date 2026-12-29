import { Button } from "@/components/ui/button";
import { CtaBox } from "@/components/ui/section";

export default function CalloutDemo() {
  return (
    <div className="example__wide">
      <CtaBox title="Need enterprise support?" text="Direct help from the people who build Prisma ORM.">
        <Button to="enterprise" icon="arrow-up-right">
          Discover enterprise support
        </Button>
      </CtaBox>
    </div>
  );
}
