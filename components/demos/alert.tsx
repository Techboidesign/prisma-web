import { Alert } from "@/components/ui/alert";

export default function AlertDemo() {
  return (
    <>
      <Alert title="Backup restored">project-x is back to today, 04:00.</Alert>
      <Alert kind="warning" title="Close to your limit">
        You have used 90% of this month’s operations.
      </Alert>
      <Alert kind="error" title="Migration failed">
        The column email already exists. Nothing was changed.
      </Alert>
    </>
  );
}
