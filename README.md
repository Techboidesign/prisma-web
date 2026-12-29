# Prisma web prototype

A working prototype of the Prisma website, rebuilt from its Figma designs with **Next.js, React, TypeScript and Tailwind CSS**: 28 pages and a design system with 86 documented components. It is responsive and has a dark and a light theme.

**[See it live](https://prisma-web-prototype.netlify.app)** · [Design system](https://prisma-web-prototype.netlify.app/design-system) · [Pricing](https://prisma-web-prototype.netlify.app/pricing)

![The homepage: a glass prism splits a beam of light behind the headline](docs/images/home.jpg)

## What is inside

- **A complete site.** Home, ORM, Postgres, Compute, MCP, Studio, pricing with a cost calculator, docs, blog, customers, partners, careers, changelog and more, all linked together.
- **A design system.** Every component has its own page with a live preview, its React code, its name in Figma, and notes on when to use it. It also shows on which pages each component is used.
- **Illustrations made of code.** The diagrams are inline SVG and take their colours from the design tokens. The prism in the header is drawn with WebGL, and you can turn it.
- **Motion with a purpose.** Animations follow the scroll or start when they come into view. They rest off screen, respect reduced motion, and can be paused in the footer.

## Homepage styles

The homepage is also a test ground for its next look. Switch between the styles with the floating panel, or open one directly:

| [Blueprint](https://prisma-web-prototype.netlify.app/?look=blueprint) | [Dot matrix](https://prisma-web-prototype.netlify.app/?look=dots) | [Grain](https://prisma-web-prototype.netlify.app/?look=grain) | [Velvet](https://prisma-web-prototype.netlify.app/?look=velvet) |
| --- | --- | --- | --- |
| ![Technical drawing on deep blue](docs/images/blueprint.jpg) | ![The prism as a wall of LED pixels](docs/images/dot-matrix.jpg) | ![Left-aligned type and the prism as fine printed lines](docs/images/grain.jpg) | ![Wide typography in the current colours](docs/images/velvet.jpg) |

Blueprint has its own settings for the background colour, the brightness and the paper.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/Techboidesign/prisma-web.git
cd prisma-web
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site on your computer and updates it while you edit |
| `npm run build` | Writes the finished site into `out/` |
| `npm start` | Serves the finished site from `out/` |
| `npm test` | Checks the types, and every internal link, image and anchor of the built pages |
| `npm run used-on` | Updates the list of pages where each component is used |

## How it is organised

```
app/            one folder per page. (site), (orm) and (system) have their own layouts
components/
  ui/           buttons, cards, tabs, forms and other basic parts
  sections/     larger blocks that several pages share
  illustrations/ diagrams drawn in SVG
  effects/      canvas backgrounds and scroll effects
  layout/       header, footer, theme and motion settings
  demos/        one example per component, shown in the design system
content/        texts and data: blog posts, releases, customers, the component catalogue
styles/         theme.css with the Tailwind scale and tokens, then one cascade layer per group
lib/            links, theme, pricing maths, WebGL and canvas drawings
docs/           the rules of the design system
```

## Why Next.js and Tailwind

- **Next.js** builds every page to plain HTML ahead of time, so the site is fast and easy to find. React runs in the browser only where something reacts, such as the calculator or the filters.
- **Tailwind is the scale.** Spacing, type sizes, corners and breakpoints are Tailwind's own steps, and the design tokens feed its theme. Figma uses the same names: `background-neutral` there is `--color-background-neutral` in CSS and `bg-background-neutral` as a class.
- **TypeScript** in strict mode checks every component and every link name.

## Rules it follows

- **Tokens first.** Components read roles such as `--color-background-default` and `--color-accent`, never a raw colour. That is why a theme or a homepage style is mostly a new set of tokens.
- **CSS before JavaScript.** Scroll effects, accordions, menus and themes use the platform: scroll timelines, popover, `details` and cascade layers.
- **Mobile first,** with Tailwind's `md` and `lg` breakpoints and BEM class names.
- **Accessible.** Semantic HTML, visible focus, and text contrast of at least 4.5:1.

More in [docs/design-system.md](docs/design-system.md).

## Publishing

Every push to `main` is built and checked by [GitHub Actions](.github/workflows/check.yml). Netlify builds the same commit with the settings in [netlify.toml](netlify.toml) and publishes it. Pull requests get their own preview.

## Credits

Design direction by [Alejandro Alvarez](https://github.com/Techboidesign). The code was written together with [Claude Code](https://claude.com/claude-code).

Prisma, its logo and its product content belong to Prisma Data, Inc. Other names, logos and photos belong to their owners. This is a prototype and not the official website, which is [prisma.io](https://www.prisma.io). Icons are from [Phosphor](https://phosphoricons.com) and [Simple Icons](https://simpleicons.org), and the fonts are under the [SIL Open Font License](public/fonts/README.md).
