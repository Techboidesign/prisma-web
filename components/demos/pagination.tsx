import { Pagination } from "@/components/ui/pagination";

export default function PaginationDemo() {
  return <Pagination pages={[1, 2, 3, null, 12]} current={2} href={() => "#main"} />;
}
