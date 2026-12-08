# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.

## Design rules

These rules compile what is defined in `src/index.css` (tokens and comments), the design critique in `DESIGN-CRITIQUE.md`, the `public/case-studies/*/README.md` conventions, and the decisions closed during the brand refresh. **Follow them for any UI change.** Where code and this file disagree, ask before changing either.

### Brand brief
Sober, with a few relaxed touches. **Blue is the voice** (rigor, structure, action). **Orange is the human moment** (curiosity, a wink). If a screen has no reason for orange, it has none.

### Colour
- Blue tokens only: `--color-primary #002FA7` (actions, links, numbers), `--ink-headline #3F4559` (headings), body ink `#12141F`, secondary text `#5A5F73`. Do not introduce new blues or greys; use the existing set.
- Orange `--color-accent #FF6F00` is **decorative only** (2.8:1 on white): never for text. Use `--color-accent-icon` for icons/arrows and `--color-accent-text` if small orange text is unavoidable.
- Orange appears **only** in these places, and the list is a ceiling, not a target:
  1. The section bar (`.section-bar`, 32×3px) that closes a section on About and case studies.
  2. (Retired.) The orange dash belongs to the section divider only; callouts do not use orange, so the two are never confused.
  3. One graphic accent per hero-level card (the Work card circle, the closing-block circle) and one dot on the **outcome** metric of each case header (never a scope figure). The end-of-title dot and the About brush dot follow "Brand semantics (Thread & Dot)" below. There is no floating hero dot, no leading title dot and no dots on the philosophy list.
  4. Tiny moments of voice: the footer line and the 404 dot.
- **Text contrast (WCAG AA, 4.5:1):** the lightest grey allowed for text is `#6B7086` (4.9:1 on white). Never use `#7A7F94`, `#8A8FA3` or `#A0A4B8` for text. Checked pairs: `#4A4F63`, `#5A5F73` on white, `#F2F6FF` and the quiet tint; `--color-index` on white and tints (6.9 to 7.5); `#8FAEFF` and `#C7D4FF` on `#12141F`; white on `#002FA7`.
- `--color-reveal #C7D4FF` is **decorative only** (never text) and is used only by the hero reveal (seed and ring).
- Semantic colours stay semantic: red = rejected/critical, green = shipped/positive.
- **Index numbers (01, 02…)** use `--color-index` (`#46537F`, a desaturated slate blue, 7.5:1 on white) so they read as labels, never as actions. Numbers appear at **one level only**: the section (case-study sections and stepper steps). Never number items inside a numbered section (rows, decisions, modules, deliverables): two levels of 01, 02 read as a sequence and confuse. Outputs/deliverables are never numbered. Use the `.idx` class for inline numbers before titles. Cards that are not ordered (Contact) show an icon instead of a number.
- Pull quotes: one large blue opening glyph centred above the quote, in `--font-display` 700 (not italic, no Georgia anywhere), no extra quote marks around the text.

### Brand semantics (Thread & Dot)
- **The idea.** The logo is the whole system: blue letters (structure), a lilac pill under them (the thread: path, process) and an orange dot at the end (the moment: decision, present, result). The hero line "Product systems for high-stakes decisions." (PT: "Sistemas de produto para decisões críticas.") says the same in words. Every screen repeats it: **a blue system, a thread, and an orange dot at the end of it.**
- **Colour meaning.** Blue = voice and structure, the only colour that clicks. `--color-thread` (`#E2E8FB`) = path, process, selection: round-capped strokes and pills, never boxes, never laid over a dark photo. Orange = the moment, at three scales: **dot** (decision, present), **bar** (section end, Result line), **sun** (destination, closing blocks only).
- **Dot rules.** A title that is a sentence ends with `<TitleStop />` (`src/components/TitleStop.tsx`: a drawn orange circle at about 0.16em, `aria-hidden`, with a real full stop kept for screen readers). A proper name (a case name such as "IntelliForge SR2R") has no stop. The dot never comes before a title, never floats alone and is never text. One orange dot per screen (the logo excluded). The **sun does not count as a dot**: "one dot per screen" counts dots only, so a screen may show a sun (the Work card circle, the closing-block circle) together with a title dot. If the screen has a thread, the dot sits at the end of the thread and the title keeps an ink period (the brush dot on About arrives only after the heading has scrolled away). If a block already shows the sun (closing blocks with `.hs-blob` / `.ceb-circle`), its title keeps an ink period. The 404 lone dot stays: a dot without its thread means "took a different route".
- **Motion.** The thread draws (`--ease-in-out`; scroll-linked means reading progress). The dot arrives after the thread (`--ease-out-back`) and never appears from nowhere. The footer logo animation is the canonical example. Reduced motion shows the final state.
- **Decorative glows and wheels stay clear of the heading area and the footer** (clip them top and bottom). The Journey wheel lives only between the page heading and the footer.
- **Voice.** Calm and precise, at most one dry wink per page (footer and 404). Say the decision, not the adjective (avoid "thoughtful", "enjoy", "intuitive", "seamless"). Short sentences that end in a period. No "actually" / "really" / "realmente" in UI copy. No em-dash asides in headings, leads, card text or subtitles (use a colon or a full stop). At most one "not X, but Y" per page. Sentence case for headings in both languages. PT translates meaning, not words, and never addresses the visitor as "tu" or "você"; one term for the unit of work: "caso de estudo" (see "PT-PT copy"). Lexicon: decision, layer, thread/path, clarity, evidence, risk, auditable.

### Typography
- Large headings (H1, H2, display numbers): **Plus Jakarta Sans** (`--font-display`), weight 800, tracking `-0.025em`. Everything else: **Inter**.
- Do not use weight 900 on headings; do not override heading tracking per page.

### Containers (three kinds, nothing else)
1. **No box** (default): text, subtitles, lists sit directly on the page.
2. **Tinted blue box** (`#F2F6FF`/`#F8FAFF`): only for real data (tables, metric strips, before/after comparisons). The one allowed exception is the About design-philosophy list: tinted boxes with 01–05 numbers and no orange dots, paired with the Venn diagram.
3. **Dark box** (`DarkBox`, `#12141F`): only for the one insight or principle of a section.
- Text lists and notes are **hairline rows**, not cards: `.cs-rows` + `.cs-row`, `.cs-numlist` + `.cs-numrow`, `.cs-decisions`. **Callout and quote, no bars and no boxes.** A brief or process note is a `.callout` (`.cs-label`, then the first paragraph at 19px/500 and the rest at 16px/400; no marker, no orange). Anyone's words are a `Quote` (`src/components/Quote.tsx`: large blue quote mark, `--font-display` text, attribution in grey 14px; `small` inside tinted containers, `card` inside listing cards: plain text in «…» in PT and “…” in EN). A result line is bold ink with no marker. Page-level pull quotes (About, Tamkeen) use the same glyph colour at display size. Quotes inside listing cards are plain text in quotation marks (Inter 15px, `#4A4F63`, attribution 14px `#6B7086`): no box, no bar, no glyph. An accent bar beside text is not part of this brand. Never a vertical bar and never an outlined or filled box around a quote, listing cards included. The About photo brush is one `--color-thread` stroke with no shadow, starting on the photo's corner and running out onto the page.
- Do not nest a box inside a box.
- **Certification cards carry no logo thumbnail** (every one was the same IxDF mark); education cards keep their school logos because those differ. 
- Cards that are **not clickable** (methodologies, education, certifications) use the quiet tint `rgba(0,47,167,0.05)`, no border, no shadow, no hover lift. White outline cards are for things that link somewhere, with one exception: the Contact info cards, which are outline cards that hold their own primary and secondary buttons (only the buttons click).

### Dividers
- Hairlines (`rgba(18,20,31,0.12)`) appear **only between rows**: none under the heading, none after the last row (the orange section bar closes the section). The existing classes already do this; do not add borders by hand.
- One decorative divider across the site: the orange section bar. No glyph dividers.

### Case studies and About
- Case study pages use `<CaseStudyShell refined>`: numbered sections, orange section bar, hairline rows. Keep the structure Hook, Research, Define, Design, Impact.
- **One heading system per case page.** Every section is an `<h2>` (numbered automatically by CSS counters, one sequence 01 to N). Never type numbers into titles, never use an uppercase eyebrow as a section title, and never nest sections (no "Solution" parent with numbered children): flatten into one list.
- Two heading levels only: `h2` for sections and `h3` (`.cs-h3`, 19px/700, no caps) for sub-blocks. Uppercase `.cs-label` (13px, `--color-index`) is a micro-label for key/value pairs, never a heading. A standfirst under an h2 is `.cs-lead` (18px/600).
- Section template: h2, optional standfirst, the evidence (rows, table, diagram), at most one dark block for the insight.
- Body text is at least 15px (rows, descriptions, paragraphs); tables, quote attributions and stat captions 14px; micro-labels 13px. Nothing important in smaller type.
- Titles never carry typed numbers (no "1. Document review", no "0. Baseline"): ordinals exist only at section level (the automatic h2 numbers), in both EN and PT.
- Sub-block titles inside a section are `h3` (`.cs-h3`), in ink colour. Blue bold text is reserved for links.
- Not clickable means not blue-filled: flow steps and similar chips use `.flow-step` (quiet tint). No shadowed cards in case studies: insights, principles and challenges are hairline rows.
- Impact is one dark block (`DarkBox`) with three columns divided by hairlines (`.cs-impact-cols`), not three coloured panels.
- Visual rhythm: no more than about 2000px of text without a visual (diagram, timeline, image, big number). Move the strongest diagram up rather than adding decoration.
- The "On this page" menu is built from the h2s, so every section must be an h2 or it will be missing from the menu.
- **Hero card controls share one slot.** The depth tabs (Summary / Intermediate / Full) and the "Show full details" toggle sit in the same place: below the meta list inside the hero card under 1024px, top-right corner of the card from 1024px up. Never above the title (the title leads on small screens).
- Section numbers are CSS counters; do not type numbers into headings.
- About uses eyebrow labels (not numbers) and the same section bar. **About dividers:** the bar sits between major sections (bio, How I Think, Beyond Design, Skills, How I Work, Education and certifications) and never between the sub-blocks of one section (Skills, Tools and Methodologies share the Skills section).
- Certification cards reserve two title lines so every card has the same height and the entity line aligns across the row.

### Action shapes and hierarchy
- **Shape = role.** Rectangle with 12px radius: navigate or commit (`.primary-btn`, `.secondary-btn`). Pill (full radius): a clickable state or selection (filters, stepper steps, toggles, active nav). Circle: icon-only control (carousel arrows, back to top). Text link with chevron: lightweight navigation (`.hs-cta`).
- **No badges on cards.** A card's category or meta line ("9 case studies", "Financial Services", "Energy") is plain text in the `.hs-meta` style (Inter 15px/500, `#5A5F73`, the same as the company line in the Journey blocks), never a pill or a tinted tag; heavy display-font labels next to a heading are too loud. Cards on the homepage and the Work listing carry no number either.
- **A pill always clicks.** Things that do not click (tags, severity, "+N") use an 8px radius and a quiet fill, never a pill.
- **One primary per page**, in the place where the visitor decides. Home: "See case studies". Case studies: "Get in touch" in the closing block. Contact: "Send an email". 404: "View work". Pages with no decision (Work, Journey, About) have none; do not add one for symmetry.
- A second action on the same page is a `.secondary-btn` or a text link, never a second primary. Do not repeat the same destination twice as buttons.
- **One toggle**: `.engagement-toggle` (pill, `#F2F6FF`, 6/14px, chevron). `.cs-details-toggle` matches it. No inline-styled toggles.
- One button size (padding 16/32, 15px/600). Never set padding, colour or radius inline on `.primary-btn` / `.secondary-btn`; a smaller variant must be added to the CSS, not to a page.
- The footer wordmark stays small (150px wide): it must not compete with the closing block above it.
- Cards in the same row of a grid share one height and put their link on the same baseline (link `margin-top: auto`), so the lowest card decides.
- Round controls keep a 44px hit area (invisible padding) even when drawn at 36px.
- Case studies and the Contact page end with `CaseEndBlock`: the homepage Work card treatment, horizontal, with two `.related-card`s stacked one above the other in a column capped at 400px (480px when the block is single column), so a long title wraps to two lines instead of stretching the card (the Contact page uses the full page width for the block itself) (the same `.related-card` used in the sidebar of the ERA and EDP pages). It replaces "next case" and "back to work" text links. The two cases are **random** (`randomCases`): never the current case and never the pair shown in the previous closing block, so no case is always promoted. Do not hard-code which cases appear.

- **Work card circle:** the orange circle rises from the bottom edge once the card's bottom edge appears on screen (progress is measured from the card's bottom, not its top) and stops at its resting height (`--orb-p`, set from scroll, no re-render). Apart from the hero showreel receding (see Motion), it is the only scroll-linked effect on the homepage; with reduced motion it sits at rest.
- **Home Work card:** the card as a whole opens `/work` ("See the work" is the stretched link). The image and the "Featured: IntelliForge SR2R" link open the featured case, and they answer each other on hover (image zooms, link underlines). Labels stay short enough for one line on a 375px screen in EN and PT ("Featured: …" / "Em destaque: …").

### Buttons and links (reuse, never invent)
- **One link behaviour everywhere:** every text link (`.hs-cta`, `.text-link` for inline links, side-menu and breadcrumb links) underlines on hover, on fine pointers only; keyboard focus keeps its outline. When a whole card links somewhere, the link text inside it underlines when the card is hovered. Never set `textDecoration` inline on a link, and never underline links permanently.
- Primary action: `.primary-btn` (blue fill, 12px radius, padding 16/32, 15px/600).
- Secondary action: `.secondary-btn` (1.5px blue border, 12px radius).
- Text link with chevron: `.hs-cta` (blue, 15px/600). It is the only text-link style; set the colour through the class, not `inherit`.
- No pill-shaped *actions* (buttons that navigate or commit) and no new button shapes. Full-radius pills exist only for selection state: filters, stepper steps, toggles, active nav (see "Action shapes and hierarchy").
- A card with two actions uses one stretched link plus one link above it (`z-index`), never nested anchors.
- Touch targets are at least 44px on `pointer: coarse`.

### Radius and spacing
- Radius language: 8px labels (tags, severity), 12px buttons and small controls, 16–20px cards, 24–28px hero and closing blocks, 10–14px for media inside a card, full radius only for selection pills and round icon controls. Do not mix other radii.
- Vertical rhythm between sections uses `--section-gap`; give a section extra room before the contact block rather than shrinking it.

### Motion (Emil Kowalski principles)
- Easing: `--ease-out` for anything that enters or responds; `--ease-out-back` only for the orange touches (and the hero's lilac seed). Never `ease` by default.
- Durations: UI feedback under 300 ms, reveals 380–420 ms, no `transition: all`; animate `transform` and `opacity`.
- Pressed state: `:active { transform: scale(0.97) }` on buttons (120 ms).
- Never animate from `scale(0)`; stagger steps are 30–80 ms.
- Hover effects (anything that moves, shadows or recolours) live inside `@media (hover: hover) and (pointer: fine)`. Rules that also style `:focus-visible` stay outside so keyboard users keep the feedback; keep the hover half of those in the media query.
- No heading weight above 800 (no 900) anywhere, CSS or inline.
- Always honour `prefers-reduced-motion`: keep fades, drop movement.
- Marquees and loops pause on hover and in reduced motion (the hero showreel is the exception on hover: it never pauses on hover, only through its pause button where it has one). At most one continuous animation per viewport.
- Hero entrance: 'the dot opens the work'. A lilac seed (--color-reveal) opens into a clip-path circle that reveals the showreel with a 2px lilac ring on its edge; the H1 lines rise from masks; the orange TitleStop lands last. ≈1.3 s, every load, text never hidden. On scroll the showreel recedes to 0.9. Reduced motion: fades only. No loading screens, logo intros or fullscreen takeovers.

### Carousels and steppers
- Every carousel supports the **swipe gesture** (touch) and horizontal trackpad scroll, as well as arrows and dots. Use `useSwipe` from `src/components/useSwipe.ts` and spread it on the viewport; it also adds `.swipe-x` (`touch-action: pan-y`).
- How I Work is a **stepper** (one phase open at a time, swipe/arrow-key navigation), not a row of expandable cards. The steps reuse the Work page filter control (`.work-filter-track` / `.work-filter-tab`); do not restyle it. No ghost numerals or decorative repeated numbers. Do not add auto-rotation.
  Panel hierarchy is four levels: the question is the panel headline (20px/700, with a caps label), then one body paragraph whose first sentence is 600 and the rest 400, then the deliverables list with its caps label and the proof link. Do not add a second headline.

### Images and video
- Artwork with transparency (e.g. `hero.webp`) goes straight on the surface: no blend modes, no extra shadow or radius.
- Thumbnails of case studies must not show a play overlay; a video thumbnail is a clean screenshot. Case pages keep their video poster.
- Case-study carousel images follow the `README.md` in their folder (exact filenames, 390:844 for phone frames).
- Do not ship screenshots of the complete UI as an image where editable layers are expected (Figma imports).

### Language and copy
- EN and PT copy stay in step: every string added to one language is added to the other.
- Hero copy stays at three short levels: eyebrow "Lead UX/UI & Product Designer · Lisbon", H1 "Product systems for high-stakes decisions.", one-sentence subtitle (about 14 words). No pipes, no second sentence in the subtitle. Buttons: "See case studies" / "Get in touch" ("Ver projetos" / "Contactar"; EN "See case studies" / "Get in touch").
- Tone: calm and precise, with at most one dry wink per page.

### EN copy (written by a human, not by a template)
- **Say what a thing is.** No definition by negation ("not X, but Y", "isn't the one people notice. It's…", "never about… it was about…", "X, not just Y"); at most one per page, none in headings. Same rule for the PT mirror.
- **No em dashes in running text** (use a colon or a full stop); they stay only in date ranges. **No trailing -ing clauses** that add nothing ("delivering…", "unifying…", "while shaping…"): close the sentence with the number or the fact.
- **Banned AI-flavoured vocabulary:** thoughtful, meaningful, foundation, ecosystem, scalable, elegance, quiet beauty, deep appreciation, reimagining, naturally, constantly/continually. Prefer plain verbs ("I lead", "I design", "I shaped"), never "Took ownership of" or "Grew from delivering".
- **No forced triplets, no generic uplifting closers, no dramatic fragments** ("One throughline.", "Clarity over complexity. Understanding before execution. Progress through collaboration."). Do not repeat a phrase across pages ("earn its place", "only as good as the decisions").
- **Numbers and names over adjectives.** Results end on the figure ("18 of 18 services in one portal. 97.8% task success.").
- **Labels (EN):** "case study / case studies" (never "work", "engagement"), buttons "See case studies" (to Work) and "Read the case study" (never "View work", "See the work", "See all work", "Read the full case study"), "Show projects", "modes" (Quick, Complete; never "paths"), "Outputs". British spelling (realised, favourites, programme, behaviour). Client quotes are never edited.

### PT-PT copy (EN and PT stay in step; these rules apply to every PT string)
- **Register: never "tu", never "você".** The visitor is addressed with the infinitive on buttons ("Ver projetos", "Enviar email"), impersonal sentences ("Há uma decisão difícil pela frente?", "Que decisão está por acertar?") or "quem" constructions. First person ("desenho", "acredito") when Nelson speaks. Professional and close: short sentences, no formalisms ("V. Exa.", "caro visitante"), no gratuitous jargon.
- **Market terms stay in English** when that is how they are used in Portugal (design system, product designer, stakeholders, briefing, handoff, workflow, showreel); everything else is translated. No untranslated English in PT UI (months: "set. 2024", "mai. 2026", "jan. 2025"; headings and labels such as "Investigação", not "Research"; internal client jargon such as "Products, Services, Utilities and Resources" is dropped). Official course titles (IxDF) stay in English.
- **Avoid calques.** Rewrite "only as good as" ("vale o que valem"), "what's broken" ("o que não está a funcionar"), "is where the project lives", "writes itself", "eventually" ("por fim", "mais tarde", never "eventualmente"), "working knowledge" ("conhecimentos intermédios"), "by default" ("de raiz", never "por omissão"), "craft" ("rigor de execução"). No English-style gerunds ("entregando", "unificando"): use a relative clause ("que reúnem", "que permitiu").
- **False friends.** "Apresentações" is presentations, not introductions: use "novos contactos". "Casos" alone is ambiguous: use "caso de estudo" in labels and counts ("9 casos de estudo", "Ver caso de estudo").
- **Result sentences name their subject** ("200 ciclos de fecho manuais passaram a um único sistema…", not "Transformou…"). A current role is written in the present tense.
- **Consistency.** One label per action, everywhere: "Ver projetos" (to Work; never "Ver trabalho", "Ver o trabalho", "Ver todo o trabalho"), "Ver caso de estudo" (never "Ver caso", "Ver o caso completo"), "Ver colaborações", "Contactar", "Saber mais". Degrees: "Mestrado em…", "Licenciatura em…". Language names in lower case ("português", "inglês"). Numbers keep the PT format already used on the site (1.000+, 97,8%).
- **Glossary.** Work = Projetos (menu: Trabalho) · Case study = Caso de estudo · Get in touch = Contactar · Hover = "Passar o rato sobre" · Broken = "Não está a funcionar" · Introductions = "Novos contactos" · By default = "De raiz".
- A client quote that was supplied in Portuguese is kept verbatim; the quotes translated from English may be tuned.

### Process
- Work on a `preview/...` branch. Never push to `main` or merge to production without being asked.
- `npm run build` writes to `docs/`, which is tracked and served. Build to a temp folder instead (`vite build --outDir <tmp>`) and never commit `docs/` from a feature branch.
- There are two repositories (`nelson-portfolio` and `nelson-portfolio-2`, the latter with fewer case studies). Design changes are made in both; keep them in sync.
- Verify in a browser (desktop, tablet 820px, mobile 390px) before calling UI work done, and say what was not checked.
