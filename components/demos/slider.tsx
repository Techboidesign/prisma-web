import { Field, Form, Slider } from "@/components/ui/field";

export default function SliderDemo() {
  return (
    <Form>
      <Field id="demo-storage" label="Storage">
        <Slider defaultValue="40" />
      </Field>
    </Form>
  );
}
