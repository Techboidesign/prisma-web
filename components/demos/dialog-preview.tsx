import { Dialog } from "@/components/ui/dialog";
import { ActionButton } from "@/components/ui/action-button";

export default function DialogPreview() {
  return (
    <Dialog
      shown
      id="dialog-preview"
      title="Delete project-x?"
      actions={
        <>
          <ActionButton variant="secondary" popoverTarget="dialog-preview" popoverTargetAction="hide">
            Keep it
          </ActionButton>
          <ActionButton popoverTarget="dialog-preview" popoverTargetAction="hide">
            Delete database
          </ActionButton>
        </>
      }
    >
      This removes the database and its backups. It can’t be undone.
    </Dialog>
  );
}
