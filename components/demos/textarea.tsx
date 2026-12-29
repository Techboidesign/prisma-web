import { Field, Form, Textarea } from "@/components/ui/field";

export default function TextareaDemo() {
  return (
    <Form>
      <Field id="demo-textarea" label="What are you building?">
        <Textarea placeholder="Tell us in a sentence or two" />
      </Field>
    </Form>
  );
}
