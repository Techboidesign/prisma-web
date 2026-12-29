import { Field, Form, Select } from "@/components/ui/field";

export default function SelectDemo() {
  return (
    <Form>
      <Field id="demo-region" label="Region">
        <Select options={["us-east-1", "eu-west-3", "ap-northeast-1"]} />
      </Field>
    </Form>
  );
}
