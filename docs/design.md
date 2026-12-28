# Design

A calm, editorial personal site that reads like Maik's own notes: warm paper,
ink, one sans-serif typeface, and a monospace voice for labels. The visual
signature is a real system diagram. Everything else stays quiet and familiar:
a scrolling page, a plain menu, real subpages.

## Direction

- **Navigation:** a normal site. Header links to Home and Blog; "About me" is
  the last section of the home page,
  plus search and the theme toggle. Every piece of content is reachable
  without touching the diagram.
- **Themes:** light and dark, switchable in the header. The first visit follows
  the system setting; a choice is saved in `localStorage` and applied in
  `BaseHead.astro` before first paint, so there is no flash.
- **Tokens:** all colours are CSS variables in `src/styles/global.css`
  (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`,
  `--dot`, `--accent`, `--accent-soft`, `--on-accent`), exposed to Tailwind
  as `bg-bg`, `text-muted`, `border-border` and so on. Light: paper `#f4f2ed`,
  ink `#1c1b19`. Dark: `#111214`, `#ecebe7`.
- **Section tones:** two accent colours, `--c-blog` (blue) for sections and links, `--c-skills` (green) for the data flowing through the diagram. No third accent. Set
  `data-tone="blog"` and friends on an element; it then exposes `--tone`.
- **Type:** Inter for text, IBM Plex Mono for labels, dates, and code.
  Eight size steps in `global.css` (`--text-meta`, `-note`, `-body`,
  `-prose`, `-heading`, `-feature`, `-title`, `-display`); components use
  these, not raw rem values (SVG diagram labels excepted).
  Sections open with their heading alone, no bracketed kicker above it.
  Every section heading ends in a blue full stop (`.title-dot`), like the
  name in the hero.
- **Signature:** the Afunto diagram in the hero
  (`src/components/index/AfuntoDiagram.astro`). A functional view, no
  technology: business context, then the backend's functional modules and
  who uses them, then the parts of each module (arc42 building block view).
  Tapping a box with an ↗ opens its level; any other box shows its sentence
  in a small card that hangs from that box (with a close button; Escape
  closes it too). Breadcrumbs lead back. All text exists in
  English and German (`afunto-c4.de.ts`, checked by a test). The data
  lives in `src/lib/afunto-c4.ts` and is copied from Afunto's arc42 docs, so
  keep it in sync with github.com/maik-hasler/afunto rather than inventing
  boxes.
- **Afunto preview:** two screenshots of Afunto's frontend (`pnpm dev` in
  its repo) with the API mocked by sample data, 1200 px wide:
  `src/assets/afunto-home.png` (full home page) and
  `src/assets/afunto-opportunity.png` (an opportunity page, cut above the
  map, whose tiles can't load offline). `AfuntoPreview.astro` shows them as
  tabs in a browser window (tabs only, no fake window dots); only the
  visitor scrolls it. On
  desktop the window stands beside the story, under a note whose short
  dotted arrow (the swoop's style) points into it; on phones it follows
  the story. There is no list of lessons: the story carries that, and one
  architecture decision follows (`AdrSummary.astro`, data in
  `src/data/afunto-adr.ts`). It sits straight on the page in the story's
  columns, no card or paper sheet: title, number, status, and date, then
  the request's way before and after the decision as dotted arrows (green
  marks the way in use), and beside it a shortened Context / Decision /
  Consequences / Rejected. The summary is localized; the full ADR exists in
  English only (PDF in `public/adr/`, rendered from Afunto's `docs/ADRs`),
  and the German link says so.
  From 900 px up, a toggle in its bar enlarges the window into a modal
  dialog over the page and shrinks it again (also Escape or a click on the
  backdrop); while enlarged, the rest of the page is inert. Below 900 px
  the window already fills the column, so there is no toggle.
- **Divider:** `SectionDivider.astro`, a dotted wave ending in the name's
  blue dot, appears once on the home page, before "About me", where the
  page turns from the work to the person. Don't add it between every
  section; space separates the rest.
- **Talk slides:** `public/talks/einsatzbereit-techtalk.pdf` is Maik's
  Einsatzbereit tech talk (German), exported from the PowerPoint file with
  LibreOffice and the deck's own fonts (Source Sans 3, Source Serif 4, IBM
  Plex Mono), speaker notes left out. Linked for download from the Afunto
  story.
- **Khaart screens:** three real phone screenshots from Maik (storage,
  search, pick list), status and navigation bars cropped, in
  `src/assets/khaart-*.png`. `ProjectScreens.astro` fans them out like
  cards and deals them when the project scrolls in; a tap opens all three
  large in a dialog (side by side, or a swipeable row on phones). Khaart
  leads the section; the smaller projects follow in one row of three. Khaart's repository is
  private, so the screenshots are the only look at it; never link it.
- **Motion:** nothing loops (WCAG 2.2.2). Data dots run three rounds along
  the diagram's arrows and fade, the drill arrows nudge three times, then
  the zoom between levels, scroll reveals (`src/scripts/reveal.ts`), and
  small hover lifts. Each dot carries its own start offset inline; that
  inline `animation-delay` must list both animations (`-Xs, 7.8s`), or
  the fade starts at once. No typed text, no demo cursor: the hero is the name,
  the blue dot, and one sentence. All of it stops under
  `prefers-reduced-motion`. Without JavaScript nothing is hidden.
- **Diagram on phones:** below 520 px the tech lines give way; below
  430 px the arrow labels do too and reappear on the arrows of a selected
  box. Focus shows as a ring in the text colour, also on the blue box.
- **Print:** `@media print` in `global.css` shows every reveal at once,
  uses light colours, and drops the header controls.
- **Links and labels:** links are blue (underlined on hover), never grey
  italics; grey italics are notes. Tags are neutral grey labels, not
  blue. Body paragraphs are ink, grey is for metadata and notes.
- **Positioning:** technology-independent on purpose. The site names no
  stack as Maik's specialism; architecture fundamentals carry across
  stacks.

## Voice

Professional and plain. Say what Maik does, with concrete facts, not how great
he is at it. No jokes or self-deprecating asides. Short sentences. No em or en
dashes.

## Content

- The biography, work history, skills, and off-duty notes live in
  `src/data/profile.ts` and use Maik's own profile details.
- Afunto is linked to `https://github.com/maik-hasler/afunto`.
- Don't mention the hosting provider in the footer.
- Avoid decorative AI-sounding copy. Use plain, specific language.

## Assets and implementation

The portrait is `src/assets/me.png`. Fonts are self-hosted OFL files in
`public/fonts/`, documented in `public/fonts/OFL.txt`. The Open Graph image is
generated by `npm run og` with `scripts/og-image.mjs` and Playwright. Never add
Wizards of the Coast assets or fonts.
