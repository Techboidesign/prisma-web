import { Carousel } from "@/components/ui/carousel";
import { PostCard } from "@/components/ui/post-card";

export default function CarouselDemo() {
  return (
    <div className="example__wide">
      <Carousel label="More posts">
        <PostCard image="post2" tag="Example" title="Next.js and Prisma Postgres auth" byline="3 min read" />
        <PostCard image="post3" tag="Example" title="Next.js and Prisma Postgres demo app" byline="6 min read" />
        <PostCard image="post1" tag="Guide" title="How to use Prisma ORM with Next.js" byline="4 min read" />
      </Carousel>
    </div>
  );
}
