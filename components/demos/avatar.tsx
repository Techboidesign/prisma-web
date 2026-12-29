import { Avatar, AvatarStack } from "@/components/ui/avatar";

export default function AvatarDemo() {
  return (
    <>
      <Avatar photo="niko" size="lg" />
      <Avatar photo="matti" />
      <Avatar size="sm">PR</Avatar>
      <AvatarStack>
        <Avatar photo="steven" />
        <Avatar photo="daniel" />
        <Avatar photo="johan" />
        <Avatar>+9</Avatar>
      </AvatarStack>
    </>
  );
}
