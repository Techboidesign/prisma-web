import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function EmptyStateDemo() {
  return (
    <EmptyState
      icon="database"
      title="No databases yet"
      action={
        <Button to="#main" icon="plus">
          Create database
        </Button>
      }
    >
      Create one and it is ready in seconds.
    </EmptyState>
  );
}
