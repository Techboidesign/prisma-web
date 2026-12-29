import { QuoteWall } from "@/components/ui/quote";
import { homeTestimonials } from "@/content/testimonials";

export default function QuoteWallDemo() {
  return (
    <div className="example__wide">
      <QuoteWall quotes={homeTestimonials} />
    </div>
  );
}
