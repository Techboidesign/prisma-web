import { Quote } from "@/components/ui/quote";
import { homeTestimonials } from "@/content/testimonials";

export default function TestimonialDemo() {
  return <Quote {...homeTestimonials[0]} />;
}
