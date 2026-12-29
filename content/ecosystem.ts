// Packages listed on prisma.io/ecosystem: name, what it does (shortened) and where it lives

export type Package = {
  name: string;
  text: string;
  /** owner/repository on GitHub. */
  repo?: string;
  /** Name on npm when it differs from `name`, null when it is not there. */
  npm?: string | null;
};

export type PackageKind = { kind: string; icon: string; summary: string; packages: Package[] };

export const packageKinds: PackageKind[] = [
  {
    kind: "Generators",
    icon: "code",
    summary: "Turn your schema into something else",
    packages: [
      { name: "prisma-zod-generator", text: "Zod schemas for every model.", repo: "omar-dulaimi/prisma-zod-generator" },
      {
        name: "prisma-erd-generator",
        text: "An entity relationship diagram of your schema.",
        repo: "keonik/prisma-erd-generator",
      },
      {
        name: "prisma-dbml-generator",
        text: "Your schema as DBML, ready to visualise.",
        repo: "notiz-dev/prisma-dbml-generator",
      },
      {
        name: "prisma-docs-generator",
        text: "An API reference made for your own schema.",
        repo: "pantharshit00/prisma-docs-generator",
      },
      {
        name: "prisma-json-schema-generator",
        text: "Your schema as JSON Schema.",
        repo: "valentinpalkovic/prisma-json-schema-generator",
      },
      {
        name: "typegraphql-prisma",
        text: "TypeGraphQL resolvers for every model.",
        repo: "MichalLytek/typegraphql-prisma",
      },
      {
        name: "prisma-typegraphql-types-generator",
        text: "TypeGraphQL classes you can edit and keep.",
        repo: "YassinEldeeb/prisma-tgql-types-gen",
      },
      {
        name: "prisma-nestjs-graphql",
        text: "Object types and inputs for NestJS GraphQL.",
        repo: "unlight/nestjs-graphql-prisma",
      },
      { name: "prisma-appsync", text: "A GraphQL API on AWS AppSync.", repo: "maoosi/prisma-appsync" },
      {
        name: "prisma-generator-nestjs-dto",
        text: "DTO and entity classes for NestJS.",
        repo: "vegardit/prisma-generator-nestjs-dto",
        npm: "@vegardit/prisma-generator-nestjs-dto",
      },
      {
        name: "prisma-class-generator",
        text: "Classes for DTOs, Swagger and TypeGraphQL.",
        repo: "kimjbstar/prisma-class-generator",
      },
      { name: "prisma-joi-generator", text: "Joi schemas for every model.", repo: "omar-dulaimi/prisma-joi-generator" },
      { name: "prisma-yup-generator", text: "Yup schemas for every model.", repo: "omar-dulaimi/prisma-yup-generator" },
      {
        name: "prisma-valibot-generator",
        text: "Small, tree-shakeable Valibot validators.",
        repo: "omar-dulaimi/prisma-valibot-generator",
      },
      { name: "zod-prisma-gen", text: "A simple way to Zod schemas.", repo: "enemyrr/zod-prisma-gen" },
      {
        name: "prisma-class-validator-generator",
        text: "Models with class-validator rules in place.",
        repo: "omar-dulaimi/prisma-class-validator-generator",
      },
      {
        name: "prisma-trpc-generator",
        text: "Working tRPC routers from your models.",
        repo: "omar-dulaimi/prisma-trpc-generator",
      },
      {
        name: "prisma-trpc-shield-generator",
        text: "A tRPC shield for your routers.",
        repo: "omar-dulaimi/prisma-trpc-shield-generator",
      },
      {
        name: "prisma-json-server-generator",
        text: "A JSON file you can run with json-server.",
        repo: "omar-dulaimi/prisma-json-server-generator",
      },
      {
        name: "prisma-mongo-json-schema-generator",
        text: "JSON Schema the way MongoDB accepts it.",
        repo: "joindeed/prisma-mongo-json-schema-generator",
      },
      {
        name: "idb-client-generator",
        text: "The Prisma API for IndexedDB in the browser.",
        repo: "prisma-idb/idb-client-generator",
        npm: "@prisma-idb/idb-client-generator",
      },
      { name: "prisma-util", text: "Split a schema over files, inherit and relate.", repo: "DavidHancu/prisma-util" },
      {
        name: "create-prisma-generator",
        text: "A starting point for your own generator.",
        repo: "YassinEldeeb/create-prisma-generator",
      },
    ],
  },
  {
    kind: "Middleware",
    icon: "funnel",
    summary: "Work between your app and your database",
    packages: [
      {
        name: "prisma-redis-middleware",
        text: "Caches queries in Redis, or in memory.",
        repo: "Asjas/prisma-redis-middleware",
      },
      {
        name: "prisma-cache-middleware",
        text: "Fewer queries, with a Redis cache in front.",
        repo: "rouzbehsbz/prisma-cache-middleware",
      },
      {
        name: "prisma-auth",
        text: "Access rules on the level of the model.",
        repo: "joindeed/prisma-auth",
        npm: "@joindeed/prisma-auth",
      },
      { name: "prisma-slug", text: "Slugs made from the fields you choose.", repo: "tubbo/prisma-slug" },
      {
        name: "prisma-query-formatter",
        text: "Readable queries with their values filled in.",
        repo: "s1owjke/prisma-query-formatter",
      },
    ],
  },
  {
    kind: "Tools",
    icon: "wrench",
    summary: "Everything around it",
    packages: [
      { name: "zod-prisma", text: "Zod schemas from your models.", repo: "CarterGrimmeisen/zod-prisma" },
      { name: "pothos", text: "GraphQL objects from models, without n+1 queries.", repo: "hayes/pothos", npm: null },
      {
        name: "adonis-prisma",
        text: "Client and auth providers for AdonisJS.",
        repo: "wahyubucil/adonis-prisma",
        npm: "@wahyubucil/adonis-prisma",
      },
      {
        name: "prisma-event-dispatcher",
        text: "Events for the models and actions you pick.",
        repo: "AvantaR/prisma-event-dispatcher",
      },
      {
        name: "react-admin",
        text: "Admins and dashboards with little code.",
        repo: "marmelab/react-admin",
        npm: "react-admin",
      },
      {
        name: "bun-mock-prisma",
        text: "A type-safe mock of the client for Bun tests.",
        repo: "tkoehlerlg/bun-mock-prisma",
      },
      { name: "prisma-rls", text: "Row-level security in the client, for any database.", repo: "s1owjke/prisma-rls" },
      {
        name: "prisma-admin",
        text: "An admin panel for your models, for any framework.",
        repo: "gzebrowski/prisma-admin",
        npm: null,
      },
      { name: "eav-to-prisma", text: "Turns an EAV database into a clean schema.", repo: "dee-wan-cms/eav-to-prisma" },
      { name: "prisma-qb", text: "Sorting, searching and filtering without the code." },
      { name: "prisma-sql", text: "Faster reads through postgres.js or better-sqlite3." },
    ],
  },
];
