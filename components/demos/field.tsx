import { Field, Form, Input } from "@/components/ui/field";

export default function FieldDemo() {
  return (
    <Form>
      <Field id="demo-project" label="Project name" hint="Lowercase letters and dashes.">
        <Input type="text" placeholder="my-app" />
      </Field>
      <Field id="demo-email" label="Email" error="Enter a full email address.">
        <Input type="email" defaultValue="ada@" aria-invalid="true" />
      </Field>
      <Field id="demo-connection" label="Connection string">
        <Input mono type="text" defaultValue="postgres://…" disabled />
      </Field>
    </Form>
  );
}
