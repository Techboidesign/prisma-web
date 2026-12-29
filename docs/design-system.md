# Prisma web design system

Short written version. The full one is live: [the design system](https://prisma-web-prototype.netlify.app/design-system.html). It is its own section with the layout of the Eclipse site: search, side menu, an overview of 86 live components, six token pages, and one page per component.

## Sources
- Colour, type and radius: `colors_and_type.css` in the Eclipse repository, copied one to one into `static/styles/tokens.css`.
- Component set: Components.fig, Tokens.fig and the Eclipse roster, plus everything built for this site.
- Grid, breakpoints, naming and motion: our own rules for the web, listed below.
- Page layouts and copy: the Figma final design pages. Exceptions are listed at the end.

## Rules
1. Dark is the default. Light is a full theme.
2. Teal is the accent everywhere. Indigo is used on Prisma ORM only (`data-product="orm"` on `<html>`).
3. Components read role tokens (`--bg`, `--fg`, `--accent`), never a raw colour.
4. Every stroke is 1px (`--line`). Borders separate things, shadows are for floating panels.
5. CSS first. A script exists only where CSS can't do the job, and its first comment says why.
6. Mobile first. Breakpoints are 48rem (768px) and 64rem (1024px), `min-width` only.
7. Class names follow BEM: `.card`, `.card__title`, `.card--wide`.
8. Icons are Phosphor Regular.
9. Backgrounds of heroes and closings always fill the full width. Callouts (`.cta`) never do.
10. No numbering such as 01, 02, and no "Yes" labels.
11. No line ends on a single word: `text-wrap: balance` or `pretty`, and the build ties the last two words. No `<br>` to fix one screen size.
12. One set of glowing bases under an illustration, and one lit object.

## Tokens
| Group | Tokens |
| --- | --- |
| Surfaces | `--bg`, `--bg-deep` (prompt boxes), `--bg-neutral-weaker`, `--bg-neutral-weak`, `--bg-neutral`, `--bg-neutral-strong` |
| Text | `--fg`, `--fg-weak`, `--fg-weaker` |
| Strokes | `--stroke-weak`, `--stroke`, `--stroke-strong`, `--stroke-stronger` |
| Accent | `--accent`, `--accent-strong`, `--accent-press`, `--on-accent`, `--accent-surface`, `--accent-stroke`, `--accent-glow` |
| Type | `--font-display` (Mona Sans), `--font-body` (Inter), `--font-mono` (JetBrains Mono), `--text-2xs` to `--text-2xl`, fluid `--subtitle`, `--title`, `--display` |
| Space | `--space-1` to `--space-16` on a 4px base, fluid `--space-section` |
| Shape | `--radius-low` 3px, `--radius` 6px, `--radius-high` 12px, `--radius-full` |
| Motion | `--dur-fast` 120ms, `--dur` 200ms, `--dur-slow` 300ms, `--curve`, `--curve-out`, `--stagger` 40ms |

## Motion
- Answers to the visitor (hover, press, open) take 300ms or less. Intros play when a block scrolls into view and play again when you come back to it.
- Rows of logos and quotes slow to a quarter speed on hover, they do not stop.
- Loops are slow and rest while off screen. The footer has a pause button, and reduced motion is respected.
- Hover styles apply only to devices with a real pointer.

## Files
```
static/         copied as is into the published site
  styles/       tokens, base, components, library, illustrations, sections, docs, utilities (one cascade layer each group)
  scripts/      theme, reveal, live, roll, press, copy, video, clip, field, prism, globe, calculator
src/            page source: build.cjs, shared parts, one file per page in pages/
```
`npm run build` copies `static/` into `dist/` and writes the pages next to it. Styles and scripts are edited in `static/`, never in `dist/`.

## Add a page
1. Copy the closest file in `src/pages/` and reuse the existing components.
2. Missing something? Add a component to `components.css` and an entry to `src/catalog.cjs`, its do and avoid lines to `src/catalog-notes.cjs`, and a preview size in `src/pages/system.cjs`.
3. Run `npm run build` and `npm test`. The build writes the pages twice, so "Used on" is always up to date.

## Where the site differs from Figma
- Pricing follows the structure and content of prisma.io/pricing, read on 27 December 2026: one plan board, info boards, a price comparison with its date, and the full table. Starter is marked popular, as on the live page (Figma marks Pro). The cost calculator uses the rates and the work per request of prisma.io/pricing/calculator.
- The docs quick start uses Prisma's real commands in place of the template text.
- Compute starters use each framework's official create command.
- Careers has its own drawings for remote work (World map) and flexible hours (Day line). The homes on the map are examples, not real addresses.
- Careers shows 45 team members. Figma says 45k, which looked like a typo.
- The ORM benchmark bars are illustrative, not measured.
- The homepage takes the stack, the vendor comparison, the customer logos and the menu that narrows on scroll from prisma.io, read on 27 December 2026.
- Blog, Customers, the Bucket story, Partners, Ecosystem and Changelog have no Figma file. Their content comes from prisma.io, read on 28 December 2026, with shortened texts. Blog shows only posts of May 2026. Each one has its own page, written in `src/posts.cjs` as a shorter version in our own words. Changelog the releases of 2026.
- The homepage header and the steps Define, Deploy, Iterate follow prisma.io (28 December 2026) instead of Figma, in our own style.
- Isometric pictures share one toolkit (`src/iso.cjs`). `src/machine.cjs` is Prisma Compute taken apart, `src/steps.cjs` the three steps.
- The light on Partners is drawn inside `scripts/prism.js` (`data-prism="beam"`), behind the glass, so the glass really bends it.
- A diagonal arrow in the menus marks a link that leaves the site.
- Accordions move with grid rows (0fr to 1fr), `--fold` and `--curve-fold`. Never animate to `height: auto`: it only moves in Chrome and jumps elsewhere.
- Studio has no Figma file. Its content comes from prisma.io/studio, read on 27 December 2026, set in this system. The tables show sample data.
- The MCP page plays a video from Prisma's YouTube channel without sound (id in `src/pages/mcp.cjs`).
- Phone layouts for Home, About, Careers and Docs were derived, because Figma has none.

## Homepage directions (December 2026)
Three trial looks for the homepage only: Blueprint, Dot matrix, Velvet. The floating panel switches them; `/?look=dots` opens one directly.
- `static/styles/looks.css`: one block per look, tokens first. Not in a layer, so it wins over the design system. The display font also sets menu, buttons, tags and links.
- `src/looks.cjs`: list and panel. `static/scripts/looks.js`: remembers the choice. Velvet follows the light and dark theme, the other two are dark only.
- Blueprint: `--l` (lightness) and `--h` (hue) set every blue. The settings button in the panel changes them, plus the paper (grid, dots, plain). To fix a choice, write its numbers in the Blueprint block.
- Dot matrix: Geist for reading, Doto only on "three steps", "500K" and the closing title. The LED prism is the normal prism canvas at an eighth of its size, enlarged without smoothing.
- To remove a look, delete its block and its line in `LOOKS`. To remove the panel, delete `looks:1` in `src/pages/home.cjs`.
- Fonts: SIL Open Font License, in `static/assets/fonts/looks/`.
