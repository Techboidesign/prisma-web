# Prisma web prototype

A working prototype of the Prisma website, rebuilt from its Figma designs: 28 pages and a design system with 86 documented components. It is responsive, has a dark and a light theme, and runs without a framework.

**[See it live](https://prisma-web-prototype.netlify.app)** · [Design system](https://prisma-web-prototype.netlify.app/design-system.html) · [Pricing](https://prisma-web-prototype.netlify.app/pricing.html)

![The homepage: a glass prism splits a beam of light behind the headline](docs/images/home.jpg)

## What is inside

- **A complete site.** Home, ORM, Postgres, Compute, MCP, Studio, pricing with a cost calculator, docs, blog, customers, partners, careers, changelog and more, all linked together.
- **A design system.** Every component has its own page with a live preview, its code, and notes on when to use it. It also shows on which pages each component is used.
- **Illustrations made of code.** The diagrams are inline SVG and take their colours from the design tokens. The prism in the header is drawn with WebGL, and you can turn it.
- **Motion with a purpose.** Animations follow the scroll or start when they come into view. They rest off screen, respect reduced motion, and can be paused in the footer.

## Homepage styles

The homepage is also a test ground for its next look. Switch between the styles with the floating panel, or open one directly:

| [Blueprint](https://prisma-web-prototype.netlify.app/?look=blueprint) | [Dot matrix](https://prisma-web-prototype.netlify.app/?look=dots) | [Velvet](https://prisma-web-prototype.netlify.app/?look=velvet) |
| --- | --- | --- |
| ![Technical drawing on deep blue](docs/images/blueprint.jpg) | ![The prism as a wall of LED pixels](docs/images/dot-matrix.jpg) | ![Wide typography in the current colours](docs/images/velvet.jpg) |

Blueprint has its own settings for the background colour, the brightness and the paper.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
git clone https://github.com/Techboidesign/prisma-web-prototype.git
cd prisma-web-prototype
npm install
npm start
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm start` | Builds the site and serves it on your computer |
| `npm run build` | Writes the finished site into `dist/` |
| `npm test` | Checks every internal link, script and image on the built pages |

## How it is organised

```
src/            page source: one file per page in pages/, shared parts next to it
static/         copied as is into the site
  styles/       tokens, base, components, sections; one cascade layer each
  scripts/      small scripts, each for one job that CSS can't do
  assets/       fonts and images
tools/          build, local server, link check
docs/           the rules of the design system
```

The pages are written in JavaScript templates and built into plain HTML. The browser gets no framework, only the small scripts that a page needs.

## Rules it follows

- **Tokens first.** Components read roles such as `--bg` and `--accent`, never a raw colour. That is why a theme or a homepage style is mostly a new set of tokens.
- **CSS before JavaScript.** Scroll effects, accordions, menus and themes use the platform: scroll timelines, popover, `details` and cascade layers.
- **Mobile first,** with two breakpoints and BEM class names.
- **Accessible.** Semantic HTML, visible focus, and text contrast of at least 4.5:1.

More in [docs/design-system.md](docs/design-system.md).

## Publishing

Every push to `main` is built and checked by [GitHub Actions](.github/workflows/check.yml). Netlify builds the same commit with the settings in [netlify.toml](netlify.toml) and publishes it. Pull requests get their own preview.

## Credits

Design direction by [Alejandro Alvarez](https://github.com/Techboidesign). The code was written together with [Claude Code](https://claude.com/claude-code).

Prisma, its logo and its product content belong to Prisma Data, Inc. Other names, logos and photos belong to their owners. This is a prototype and not the official website, which is [prisma.io](https://www.prisma.io). Icons are from [Phosphor](https://phosphoricons.com) and [Simple Icons](https://simpleicons.org), and the fonts are under the [SIL Open Font License](static/assets/fonts/README.md).
