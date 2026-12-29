import { IconButton } from "@/components/ui/icon-button";

export default function IconButtonDemo() {
  return (
    <>
      <IconButton icon="copy" label="Copy" />
      <IconButton icon="pencil-simple" label="Edit" />
      <IconButton icon="trash" label="Delete" />
      <IconButton icon="dots-three" label="More" quiet />
    </>
  );
}
