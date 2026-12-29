import { Field, Form, Input } from "@/components/ui/field";

export default function DateAndFileDemo() {
  return (
    <Form>
      <Field id="demo-date" label="Restore from">
        <Input type="date" />
      </Field>
      <Field id="demo-file" label="Import a dump">
        <Input type="file" />
      </Field>
    </Form>
  );
}
