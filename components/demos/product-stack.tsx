import { Database, Illustration } from "@/components/illustrations/database";
import { StackJoint } from "@/components/sections/stack";
import { Icon } from "@/components/ui/icon";
import { Tag } from "@/components/ui/tag";

export default function ProductStackDemo() {
  return (
    <div className="example__wide">
      <div className="stack">
        <article className="stack__item">
          <div className="stack__text">
            <Tag tone="caps">
              <Icon name="tree-structure" />
              Data layer
            </Tag>
            <h3 className="heading heading--lg">Prisma ORM</h3>
            <p className="copy">The contract your whole stack is built around.</p>
          </div>
          <div className="stack__art">
            <Illustration width={200} height={150}>
              <Database x={100} y={110} width={64} discs={3} lit />
            </Illustration>
          </div>
        </article>
        <StackJoint file="contract.prisma" text="The shared contract across your stack" />
      </div>
    </div>
  );
}
