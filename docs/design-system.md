# Prisma web design system

Short written version. The full one is live: [the design system](https://prisma-web-prototype.netlify.app/design-system). It is its own section with the layout of the Eclipse site: search, side menu, an overview of 86 live components, six token pages, and one page per component.

## Sources
- Colour, type and radius: `colors_and_type.css` in the Eclipse repository, copied one to one into `styles/theme.css`. The small radius is 4px in place of 3px, to stay on Tailwind's scale.
- Component set: Components.fig, Tokens.fig and the Eclipse roster, plus everything built for this site.
- Grid, breakpoints, naming and motion: our own rules for the web, listed below.
- Page layouts and copy: the Figma final design pages. Exceptions are listed at the end.

## Rules
1. Dark is the default. Light is a full theme.
2. Teal is the accent everywhere. Indigo is used on Prisma ORM only (`data-product="orm"` on `<html>`).
3. Components read role tokens (`--color-background-default`, `--color-foreground-neutral`, `--color-accent`), never a raw colour.
4. Every stroke is 1px (`--line`). Borders separate things, shadows are for floating panels.
5. CSS first. A client component exists only where something reacts to the visitor, or where CSS can't do the job.
6. Mobile first, with Tailwind's breakpoints `md` (48rem) and `lg` (64rem): `@media (width >= theme(--breakpoint-md))`.
7. Class names follow BEM: `.card`, `.card__title`, `.card--wide`.
8. Icons are Phosphor Regular.
9. Backgrounds of heroes and closings always fill the full width. Callouts (`.cta`) never do.
10. No numbering such as 01, 02, and no "Yes" labels.
11. No line ends on a single word: `text-wrap: balance` or `pretty`, and a fixed space (`&nbsp;`) before the last word where that is not enough. No `<br>` to fix one screen size.
12. One set of glowing bases under an illustration, and one lit object.

## Tokens
| Group | Tokens |
| --- | --- |
| Surfaces | `--color-background-default`, `--color-background-default-deep` (prompt boxes), `--color-background-neutral-weaker`, `--color-background-neutral-weak`, `--color-background-neutral`, `--color-background-neutral-strong` |
| Text | `--color-foreground-neutral`, `--color-foreground-neutral-weak`, `--color-foreground-neutral-weaker` |
| Strokes | `--color-stroke-neutral-weak`, `--color-stroke-neutral`, `--color-stroke-neutral-strong`, `--color-stroke-neutral-stronger` |
| Accent | `--color-accent`, `--color-accent-strong`, `--color-accent-press`, `--color-accent-reverse`, `--color-accent-surface`, `--color-accent-stroke`, `--color-accent-glow` |
| Type | `--font-display` (Mona Sans), `--font-sans` (Inter), `--font-mono` (JetBrains Mono), `--text-2xs` to `--text-2xl`, fluid `--text-subtitle`, `--text-title`, `--text-display` |
| Space | Tailwind's 4px step: `--spacing(4)` in CSS, `gap-4` or `p-4` as a class, fluid `--spacing-section` |
| Shape | `--radius-sm` 4px, `--radius-md` 6px, `--radius-xl` 12px, `--radius-full` |
| Motion | `--duration-fast` 120ms, `--duration-base` 200ms, `--duration-slow` 300ms, `--ease-base`, `--ease-out`, `--stagger` 40ms |

## Motion
- Answers to the visitor (hover, press, open) take 300ms or less. Intros play when a block scrolls into view and play again when you come back to it.
- Rows of logos and quotes slow to a quarter speed on hover, they do not stop.
- Loops are slow and rest while off screen. The footer has a pause button, and reduced motion is respected.
- Hover styles apply only to devices with a real pointer.

## Names shared with Figma
- A colour token is the last part of the Figma variable: `color/background/background-neutral` is `--color-background-neutral`, or `bg-background-neutral` as a Tailwind class.
- Sizes use Tailwind's names on both sides: `gap-4`, `text-sm`, `rounded-md`.
- A component has one name: `icon-button` in Figma is `IconButton` in `components/ui/icon-button.tsx` and `.icon-button` in CSS.
- The accent tokens change with the product. They have no Figma variable yet.

## Add a component
1. Reuse what is in `components/ui` and `components/sections`. Sizes come from Tailwind's scale, colours from the role tokens.
2. New component: one file in `components/ui`, its styles in `styles/`, and an example in `components/demos`.
3. Describe it in `content/catalog/`: when to use it, when not, and its Figma name. The design system shows the example with its own source, so the two always match.
4. Run `npm run build`, `npm run used-on` and `npm test`.

## Where the site differs from Figma
- Pricing follows the structure and content of prisma.io/pricing, read on 27 December 2026: one plan board, info boards, a price comparison with its date, and the full table. Starter is marked popular, as on the live page (Figma marks Pro). The cost calculator uses the rates and the work per request of prisma.io/pricing/calculator.
- The docs quick start uses Prisma's real commands in place of the template text.
- Compute starters use each framework's official create command.
- Careers has its own drawings for remote work (World map) and flexible hours (Day line). The homes on the map are examples, not real addresses.
- Careers shows 45 team members. Figma says 45k, which looked like a typo.
- The ORM benchmark bars are illustrative, not measured.
- The homepage takes the stack, the vendor comparison, the customer logos and the menu that narrows on scroll from prisma.io, read on 27 December 2026.
- Blog, Customers, the Bucket story, Partners, Ecosystem and Changelog have no Figma file. Their content comes from prisma.io, read on 28 December 2026, with shortened texts. Blog shows only posts of May 2026. Each one has its own page, written in `content/posts/` as a shorter version in our own words. Changelog the releases of 2026.
- The homepage header and the steps Define, Deploy, Iterate follow prisma.io (28 December 2026) instead of Figma, in our own style.
- Isometric pictures share one toolkit (`components/illustrations/isometric.tsx`). `compute-machine.tsx` is Prisma Compute taken apart, `steps.tsx` the three steps.
- The light on Partners is drawn inside `lib/canvas/prism.ts` (`<PrismCanvas beam />`), behind the glass, so the glass really bends it.
- A diagonal arrow in the menus marks a link that leaves the site.
- Accordions move with grid rows (0fr to 1fr), `--fold` and `--ease-fold`. Never animate to `height: auto`: it only moves in Chrome and jumps elsewhere.
- Studio has no Figma file. Its content comes from prisma.io/studio, read on 27 December 2026, set in this system. The tables show sample data.
- The MCP page plays a video from Prisma's YouTube channel without sound (id in `app/(site)/mcp/page.tsx`).
- Phone layouts for Home, About, Careers and Docs were derived, because Figma has none.

## Visual directions (December 2026)
Three trial looks for the homepage, Prisma ORM, Prisma Postgres and Prisma Compute: Blueprint, Dot matrix, Grain. The floating panel switches them; `/?look=dots` or `/postgres?look=dots` opens one directly.
- `styles/looks.css`: one block per look, tokens first. Not in a layer, so it wins over the design system. The display font also sets menu, buttons, tags and links.
- `components/looks/`: the list, the panel, and the script that remembers the choice. Grain follows the light and dark theme, the other two are dark only.
- `styles/looks-products.css`: what the looks need on the three product pages. `components/looks/product-art.tsx` has one header drawing per product: Blueprint shows its lines and names, Dot matrix and Grain see it through a mask. Prisma ORM stays indigo in every look.
- `.section--pale` marks a section that Grain prints on pale paper. The other looks ignore it.
- Blueprint: `--l` (lightness) and `--h` (hue) set every blue. The settings button in the panel changes them, plus the paper (grid, dots, plain). To fix a choice, write its numbers in the Blueprint block.
- Dot matrix: Geist for reading, Doto only on "three steps", "500K" and the closing title. The LED prism is the normal prism canvas at an eighth of its size, enlarged without smoothing.
- Grain sets words left and right on printed textures: noise, scan bars, fine rules and hatching. All are CSS masks and gradients, coloured by tokens. Its pale bands reuse the light theme.
- `.mark` highlights words in a title like selected text, in the colours of `::selection`. Once per page at most.
- To remove a look, delete its block and its entry in `components/looks/`. To remove the panel, take `LookScript` and `LookPanel` out of the four pages.
- Fonts: SIL Open Font License, in `public/fonts/looks/`.
