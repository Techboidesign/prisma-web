import { Accordion } from "@/components/ui/accordion";

export default function AccordionDemo() {
  return (
    <div className="example__wide">
      <Accordion
        name="faq-demo"
        open={0}
        items={[
          ["Is Prisma ORM free?", "Always. It is open source."],
          ["Can I change plans later?", "Yes, at any time, from the Console."],
          ["Do you charge for egress?", "Not for your database."],
        ]}
      />
    </div>
  );
}
