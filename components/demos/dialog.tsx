import { Dialog } from "@/components/ui/dialog";
import { ActionButton } from "@/components/ui/action-button";

export default function DialogDemo() {
  return (
    <>
      <ActionButton variant="secondary" popoverTarget="dialog-demo">
        Delete database
      </ActionButton>
      <Dialog
        id="dialog-demo"
        title="Delete project-x?"
        actions={
          <>
            <ActionButton variant="secondary" popoverTarget="dialog-demo" popoverTargetAction="hide">
              Keep it
            </ActionButton>
            <ActionButton popoverTarget="dialog-demo" popoverTargetAction="hide">
              Delete database
            </ActionButton>
          </>
        }
      >
        This removes the database and its backups. It can’t be undone.
      </Dialog>
    </>
  );
}
