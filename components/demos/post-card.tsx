import { PostCard } from "@/components/ui/post-card";

export default function PostCardDemo() {
  return (
    <div className="example__wide">
      <div className="carousel" tabIndex={0} role="group" aria-label="Posts">
        <PostCard image="post1" tag="Guide" title="How to use Prisma ORM with Next.js" byline="4 min read" />
        <PostCard image="post2" tag="Example" title="Next.js and Prisma Postgres auth" byline="3 min read" />
        <PostCard image="post3" tag="Example" title="Next.js and Prisma Postgres demo app" byline="6 min read" />
      </div>
    </div>
  );
}
