import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <>
      <Button to="#main" icon="database">
        Create database
      </Button>
      <Button to="#main" variant="secondary" icon="book-open">
        Read the docs
      </Button>
      <Button to="#main" variant="ghost" icon={null}>
        Ghost
      </Button>
      <Button to="#main" size="lg">
        Large
      </Button>
      <Button to={null} variant="secondary">
        Not ready
      </Button>
    </>
  );
}
