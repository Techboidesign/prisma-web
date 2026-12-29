// The five ways Prisma and Next.js fit together, one tab each on the Stack page

export type NextExample = { label: string; title: string; text: string[]; file: string; code: string };

export const nextExamples: NextExample[] = [
  {
    label: "Static data",
    title: "Static site generation with Prisma",
    text: [
      "Server Components, the default in the App Router, let you fetch data directly in your components without extra wrappers or special functions.",
      "Here's a blog page that is statically generated at build time. The data fetching happens server-side, and the HTML is generated once during build.",
    ],
    file: "app/blog/[slug]/page.tsx",
    code: `import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// Return a list of \`params\` to populate the [slug] dynamic segment
export async function generateStaticParams() {
  const posts = await prisma.post.findMany()

  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// Multiple versions of this page will be statically generated
// using the \`params\` returned by \`generateStaticParams\`
export default async function Page({ params }: { params: { slug: string } }) {
  // Fetch the post based on slug
  const post = await prisma.post.findUnique({
    where: { slug: params.slug },
  })

  // Simple demo rendering
  return (
    <div>
      <h1>{post?.title || 'Post not found'}</h1>
      <p>{post?.content || 'No content available'}</p>
    </div>
  )
}`,
  },
  {
    label: "Dynamic data",
    title: "Dynamic data with Prisma",
    text: [
      "Server Components can also fetch fresh data on every request. Opt out of static rendering and query your database directly from the component. The page always shows the latest rows and no data fetching code is sent to the browser.",
    ],
    file: "app/dashboard/page.tsx",
    code: `import { prisma } from '@/lib/prisma'

// Render on every request
export const dynamic = 'force-dynamic'

export default async function Dashboard() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' },
    take: 10,
  })

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}`,
  },
  {
    label: "Server Actions",
    title: "Server Actions with Prisma",
    text: [
      "Server Actions let you change data from a form without writing an API route. The function runs on the server, writes with Prisma, and refreshes the page that shows the data.",
    ],
    file: "app/posts/actions.ts",
    code: `'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'

export async function createPost(formData: FormData) {
  await prisma.post.create({
    data: {
      title: formData.get('title') as string,
      content: formData.get('content') as string,
    },
  })

  revalidatePath('/posts')
}`,
  },
  {
    label: "API routes",
    title: "API Routes with Prisma",
    text: [
      "Route Handlers expose your data to other clients, such as mobile apps or webhooks. Use Prisma Client inside the handler and return the result as JSON.",
    ],
    file: "app/api/posts/route.ts",
    code: `import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const posts = await prisma.post.findMany()
  return NextResponse.json(posts)
}

export async function POST(request: Request) {
  const { title, content } = await request.json()
  const post = await prisma.post.create({
    data: { title, content },
  })
  return NextResponse.json(post, { status: 201 })
}`,
  },
  {
    label: "Client Components",
    title: "Client Components with Prisma",
    text: [
      "Prisma Client runs on the server only. Load the data in a Server Component and pass it to the Client Component as props. The generated types travel with it.",
    ],
    file: "app/posts/post-list.tsx",
    code: `'use client'

import type { Post } from '@prisma/client'

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}`,
  },
];
