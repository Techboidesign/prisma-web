import { Combobox, Field, Form } from "@/components/ui/field";

export default function ComboboxDemo() {
  return (
    <Form>
      <Field id="demo-framework" label="Framework">
        <Combobox
          list="demo-frameworks"
          placeholder="Type to search"
          options={["Next.js", "NestJS", "Remix", "TanStack", "Express"]}
        />
      </Field>
    </Form>
  );
}
