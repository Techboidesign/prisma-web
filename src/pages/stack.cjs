const L=require('../lib.cjs'),P=require('../parts.cjs');const {button,buttons,section,icon,link,photo}=L;const S=require('../assets/stack.json');
const G='https://www.prisma.io/docs/guides/nextjs';
const STATIC=`// app/blog/[slug]/page.tsx
import { PrismaClient } from '@prisma/client'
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
}`;
const panel=([t,p,s])=>{const [f,...r]=s.split('\n');return P.feature(t,p,L.codeblock(f.replace('// ',''),r.join('\n').trim()))};
const names=['Static data','Dynamic data','Server Actions','API routes','Client Components'];
const all=[['Static site generation with Prisma',"Server Components, the default in the App Router, let you fetch data directly in your components without extra wrappers or special functions.</p><p class=\"copy\">Here's a blog page that is statically generated at build time. The data fetching happens server-side, and the HTML is generated once during build.",STATIC],...S];
const post=(img,t,p,k)=>`<article class="card card--post reveal"><img class="card__cover" src="assets/img/${img}.webp" alt="" width="640" height="360" loading="lazy"><p class="card__meta"><span class="tag">Release</span><span class="note">October 22, 2025</span></p><h3 class="heading">${link(k,t,'card__link')}</h3><p class="small clamp">${p}</p><div class="card__foot person">${photo('johan','person__photo person__photo--sm',24)}<p class="small">Johan Schmidt</p></div></article>`;
const ex=(ic,t,p,b,cls='')=>`<article class="card reveal${cls}"><div class="card__head">${L.tile(ic)}<h3 class="heading">${t}</h3></div><p class="small clamp clamp--four">${p}</p><div class="card__foot">${buttons(b)}</div></article>`;
const u=(l,k,v='secondary')=>button(l,k,{v,i:'arrow-up-right'});
module.exports={slug:'stack',title:'Prisma and Next.js | Prisma in your stack',desc:"Build fast, type-safe Next.js apps with the world's most popular TypeScript ORM and the first serverless Postgres without cold starts.",scripts:['field'],body:`
<section class="section hero hero--glow split hero--split">${L.field('grid')}
<div class="hero__body hero__body--start split__text"><p class="eyebrow">${icon('stack')}Prisma in your stack</p><h1 class="display" style="--i:1">The easiest way to use Prisma in Next.js</h1><p class="subtitle" style="--i:2">Build fast, type-safe Next.js apps with the world's most popular TypeScript ORM and the first serverless Postgres without cold starts.</p><div style="--i:3">${buttons([button('Try Next.js with Prisma',G,{lg:1}),button('Read the docs','docs',{lg:1,v:'secondary',i:'book-open'})])}</div></div>
<div class="split__media pair" data-live aria-hidden="true"><div class="pair__tile pop" style="--i:2">${L.brand('Nextdotjs')}</div><span class="pair__link"></span><div class="pair__tile pair__tile--lit pop" style="--i:5">${L.mark()}</div></div></section>
${section(L.cards([
{icon:'lightning',title:'Built for high-performance web apps',text:'Built on unikernels, Prisma Postgres runs on bare metal servers for peak performance and infinite scalability.'},
{icon:'snowflake',title:'Serverless, without cold starts',text:'The first serverless database with pay-as-you-go pricing, no infrastructure management, and zero cold starts.'},
{icon:'cloud-arrow-down',title:'Flexible data fetching and rendering',text:'Display your data using client-side rendering, server-side rendering and static site generation.'},
{icon:'globe-hemisphere-west',title:'Built-in global caching',text:'Add a cache strategy to any database query and its results will be cached close to your users for peak performance and UX.'},
{icon:'umbrella',title:'End-to-end type safety',text:'Pairing Prisma with Next.js ensures your app is coherently typed, from the database to your React components.'},
{icon:'users-three',title:'Helpful communities',text:'Both Next.js and Prisma have vibrant communities where you find support, fun events and amazing developers.'}]),{center:1,head:'<h2 class="title">Why Prisma and Next.js?</h2>'})}
${section(L.tabs('fit',names.map((n,i)=>({label:n,body:panel(all[i])})),' tabs--feature tabs--code reveal'),{center:1,head:'<h2 class="title">How Prisma and<br>Next.js fit together</h2><p class="copy">Prisma’s database tools are the perfect fit for building Next.js applications, serving as the data access layer for Server Components, Server Actions, Route Handlers, and standalone services.</p>'})}
${section(`<div class="cards">${post('post1','How to use Prisma ORM with Next.js','Learn how to build a fullstack Next.js app with Prisma Postgres from scratch! This tutorial starts with bootstrapping an app using create-next-app and provides step-by-step instructions for gradually adding more functionality.',G)}${post('post2','Next.js and Prisma Postgres auth example','This demo for a blogging application demonstrates how to build login functionality using Prisma Postgres and Next.js. It uses “Login with GitHub” by default and can easily be expanded to other authentication providers.','examples')}${post('post3','Next.js and Prisma Postgres demo app','A small full-stack app that shows pages, forms and API routes working with one Prisma Postgres database.','examples')}</div>`,{center:1,head:'<h2 class="title">Learn by building</h2>'})}
<section class="section section--flush" aria-label="Testimonial"><figure class="big-quote reveal"><blockquote class="big-quote__text">“Next.js and Prisma is the ultimate combo if you need a database in React apps!”</blockquote><figcaption>${L.person('Guillermo Rauch','CEO & Founder','Vercel','guillermo').replace('CEO & F','CEO &amp; F')}</figcaption></figure></section>
${section(`<div class="cards cards--five">${ex('file-text','next-forge, a SaaS starter kit','A starter template for modern SaaS apps. next-forge comes with Next.js, auth, DB and ORM, payments, docs, blog, analytics, emails, and a lot more, to save you the initial boilerplate.',[u('Visit next-forge','https://www.next-forge.com')])}${ex('file-text','Prisma in Next.js, a favorite way to work with databases','Best practices for using Prisma with the App Router: server components, server actions, and edge middleware, plus efficient querying, handling migrations, and deploying.',[u('Read tutorial',G)])}${ex('file-text','Fullstack form builder','A tutorial that builds a fullstack form application: responsive, drag and drop, with different kinds of layout fields and many field types.',[u('Read tutorial',G)])}${ex('code','T3 stack','A web development stack focused on simplicity, modularity, and full-stack type safety. It includes Next.js, tRPC, Tailwind, TypeScript, Prisma and NextAuth.',[u('Visit create.t3.gg','https://create.t3.gg')],' card--half')}${ex('code','Blitz.js','An application framework built on top of Next.js and Prisma. It brings back the simplicity and conventions of server-rendered frameworks like Ruby on Rails.',[u('Visit Blitz.js','https://blitzjs.com')],' card--half')}</div>`,{center:1,head:'<h2 class="title">Community examples</h2>'})}
${L.closing('Ship your Next.js app','Start from the guide, or create a database and connect the app you already have.',[button('Try Next.js with Prisma',G),button('Create database','console',{v:'secondary',i:'database'})],'Free to get started, no credit card needed.')}`};
