import { ActionButton } from "@/components/ui/action-button";
import { Toast } from "@/components/ui/toast";

export default function ToastDemo() {
  return (
    <>
      <Toast>Connection string copied</Toast>
      <ActionButton variant="secondary" popoverTarget="toast-demo">
        Show it in place
      </ActionButton>
      <Toast id="toast-demo">Connection string copied</Toast>
    </>
  );
}
