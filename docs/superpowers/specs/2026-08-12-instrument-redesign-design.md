# Instrument — Redesign of santichai-profile

**Date:** 2026-08-12
**Status:** Approved
**Scope:** Full visual and layout redesign of the existing single-page portfolio. Content is unchanged.

---

## 1. Problem

The current site is competent but anonymous. Poppins, `#3B82F6` blue, rounded cards with soft
grey borders, a circular avatar, a waving-hand emoji, and a typing effect are the standard
ingredients of a portfolio template. Nothing on the page distinguishes this developer from any
other developer, and nothing is memorable ten seconds after closing the tab.

The site is also structurally underused: `data/experiences.ts` carries a `duties` field that no
component renders, and several data sets that are naturally tabular (the six About facts, the five
skill categories) are presented as card grids, which costs vertical space and scannability without
adding meaning.

## 2. Direction: Instrument

The work in this portfolio is instrumentation. Persona Health and the Media Collection System are
hospital-adjacent systems; MOC Event is government administration; POS Laundry is a till; Traceability
Durio follows fruit through a supply chain; SUT UAV Drone visualises telemetry. These are tools that
people operate, not marketing sites.

The design borrows the language of an instrument panel: every value carries a label, numbers are set
in tabular monospace and read as instrument readouts, rules are hairlines rather than boxes, and the
one saturated colour behaves like a status lamp — it means *active*, and it is never used for
decoration.

This direction was chosen from three presented options (Instrument, Night Market, Grid) after review
of live specimens.

### Deliberate rejections

- **No circular avatar.** The portrait sits in a rectangular frame with corner crop marks.
- **No emoji.** Section identity comes from the mono label system.
- **No typing effect.** The name reveals once, via blur-in, and then stops.
- **Mono is rationed.** Labels, numbers, dates, and stack chips only. All prose is Plex Sans.
  Unrationed monospace turns the page into a "hacker terminal" theme, which is its own template.

## 3. Design system

### 3.1 Colour

Dark is the default theme. Both themes are defined as complete token sets; no colour is defined
only inside a theme block.

**Dark**

| Token | Value | Use |
|---|---|---|
| `ground` | `#0B1014` | page background |
| `panel` | `#121A20` | cards, raised surfaces |
| `panel-2` | `#18232B` | nested surfaces, hover |
| `line` | `#1E2A33` | hairlines, borders |
| `line-strong` | `#2B3A45` | emphasised dividers |
| `text` | `#DCE5EA` | body and headings |
| `muted` | `#788994` | secondary prose, labels |
| `signal` | `#FF6B35` | status lamp, primary button fill, hover rail |
| `data` | `#5FD3C4` | numbers, role line, metrics |

**Light**

| Token | Value | Use |
|---|---|---|
| `ground` | `#F4F6F7` | page background |
| `panel` | `#FFFFFF` | cards, raised surfaces |
| `panel-2` | `#EDF1F3` | nested surfaces, hover |
| `line` | `#DCE3E6` | hairlines, borders |
| `line-strong` | `#C3CED4` | emphasised dividers |
| `text` | `#0B1014` | body and headings |
| `muted` | `#5A6B75` | secondary prose, labels |
| `signal` | `#E5501B` | status lamp, primary button fill, hover rail |
| `data` | `#0D7268` | numbers, role line, metrics |

**Contrast rule.** A colour used as a fill and the same colour used as text need different values.
Two extra tokens exist for this and must be used wherever the colour carries text:

- `signal-text` — dark `#FF6B35`, light `#C2410C` (4.6:1 on `#FFFFFF`; the fill value `#E5501B`
  is only 3.2:1 and fails for body-size text).
- `data-text` — dark `#5FD3C4`, light `#0D7268`.

**Button rule.** The primary button is a `signal` fill with `ground`-coloured text. White on the
dark-theme orange is 2.9:1 and fails; the dark ink `#0B1014` measures 6.7:1 on `#FF6B35` and 5.0:1
on `#E5501B`, passing AA in both themes and reading correctly as a lit lamp with a dark legend.
`--on-signal` therefore holds `#0B1014` in both themes.

Every text/background pair must reach WCAG AA (4.5:1 for body, 3:1 for text 18px+/bold) in both
themes.

### 3.2 Typography

Poppins is removed. Two families, loaded through `next/font/google`:

- **IBM Plex Sans** — 400 / 500 / 600. Headings and all prose.
- **IBM Plex Mono** — 400 / 500. Labels, numbers, dates, stack chips, nav items.

Scale:

| Role | Size | Notes |
|---|---|---|
| Hero name | `clamp(40px, 9vw, 76px)` | 600, tracking `-0.03em`, line-height `1.02` |
| Section heading | `clamp(26px, 4.5vw, 36px)` | 600, tracking `-0.025em` |
| Sub-heading | 22px | 600 |
| Body large | 18px | line-height 1.65 |
| Body | 16px | line-height 1.62 |
| Body small | 14px | |
| Mono label | 10–11px | 500, tracking `0.16em`, uppercase |
| Readout number | 20–24px | mono 500, `font-variant-numeric: tabular-nums` |

Prose columns cap at roughly 65 characters. Headings get `text-wrap: balance`.

### 3.3 Layout and the rule system

Container is 1120px with 20px gutters, 32px from the `sm` breakpoint. Desktop uses a 12-column grid.

The signature device is a **section rule**: a 1px full-width line with a mono label sitting on it at
the left and a count or index at the right.

```
─── STACK ───────────────────────────── 05 CATEGORIES ───
```

This is implemented once as `components/ui/Rule.tsx` and used by every section, which is what makes
the page read as one instrument rather than a stack of unrelated blocks.

Counts shown in the right slot must be derived from the data arrays at render time, never hardcoded,
so they cannot drift from the content.

Because the whole site is now dark, the old `default` / `tinted` / `dark` section variants collapse.
Section separation comes from the rule system plus a subtle alternation between `ground` and
`panel` backgrounds.

### 3.4 Motion

Motion is used to make the page feel instrumented, not animated. Four react-bits components:

| Component | Placement | Added dependency |
|---|---|---|
| `Scanner` | Hero background — calm oscilloscope band sweep | `ogl` |
| `SpotlightCard` | Project cards — light follows cursor | none |
| `BlurText` | Hero name — one-time blur-in reveal | `motion` |
| `CountUp` | Hero readout numbers | `motion` |

`Scanner` is the hero background rather than `Aurora` or `Particles`. Those are soft coloured fields
that belong to a different visual world; `Scanner` renders interference bands sweeping across the
frame like an oscilloscope, which is the same instrument language as the rest of the page. It takes
`color1` / `color2` / `color3`, `opacity`, `scanline`, `grain`, and `vignette` props, so it is tuned
to the palette rather than imposing its own: `color1` = `ground`, `color2` = `data`, `color3` =
`signal` at low `brightness`, with `mouseInteraction` off so it never competes with the text.

A `Squares` component was considered first but no longer exists in the react-bits registry. If a
zero-dependency background is wanted later, `ShapeGrid` and `DotField` are the canvas alternatives.

The existing `Reveal` scroll wrapper is kept, retargeted at `motion`.

**Reduced motion.** Under `prefers-reduced-motion: reduce` the grid renders one static frame,
`CountUp` renders its final value immediately, `BlurText` renders plain text, and `Reveal` renders
its children without transform.

## 4. Section-by-section

Content comes entirely from the existing `data/*.ts` files, which are not modified.

**Navbar.** Thin bar. Left: `SY` monogram in mono with a `signal` status dot. Centre: nav links as
uppercase mono at 11px. Right: theme toggle and a `Download CV` button. On scroll past 20px a
hairline bottom border and backdrop blur appear. Mobile: a full-screen panel with large Plex Sans
links, each prefixed by its section index.

**Hero.** Full viewport height less the nav. `Scanner` background at low opacity, masked with a
radial fade so it does not compete with the text. Opens with a rule reading `PROFILE / BKK` on the left and a
`● AVAILABLE` lamp on the right. Then the name via `BlurText`, the role in mono `data` colour, and
the tagline. Below that a three-cell readout strip separated by hairlines: `EXPERIENCE 5+ YRS`,
`SHIPPED 09 PROJ` (count derived from `projects.length`, animated by `CountUp`), `BASE BKK GMT+7`.
Two calls to action: `Download CV` as the `signal` button, `Get in touch` as a hairline button.

The portrait sits in a rectangular frame with corner crop marks, rendered desaturated with a slight
teal cast and returning to full colour on hover and on focus.

**About.** Rule `ABOUT`. Two columns: the summary as body-large prose at 60 characters on the left;
on the right the six profile facts as a **spec table** — `dt` in mono, `dd` in Plex Sans, hairline
between rows. The current six rounded cards are replaced, because six label/value pairs are a table.

**Skills.** Rule `STACK` with a category count. A **matrix** rather than a card grid: each category
is a row with its mono label in a fixed left column and its skills flowing right as small bordered
mono chips. No proficiency bars — the data does not contain proficiency and inventing it would be
dishonest.

**Experience.** Rule `EXPERIENCE` with a role count. A left rail marked with ruler-style ticks, one
per entry. Dates in tabular mono in the left column; position, company, summary, `duties` as a
bulleted list, and `projects` as mono chips on the right. This is the first time `duties` appears in
the UI.

**Projects.** Rule `SELECTED WORK` with the project count. A responsive grid of `SpotlightCard`s,
each showing a zero-padded index, the category in mono, the name, the description, and up to three
stack chips with a `+n` overflow chip. A `signal` hairline rail appears on the card's left edge on
hover and on keyboard focus. Clicking opens the detail dialog. No category filter: nine projects
across eight categories would give one item per filter.

**Project dialog.** Rebuilt on shadcn's `Dialog` (Radix), so focus is trapped, `Escape` and overlay
dismissal are handled, and the trigger is restored on close — none of which the current hand-rolled
modal does. Styled as an instrument panel with corner ticks and mono field labels: `CLIENT`,
`CATEGORY`, `STACK`.

**Contact.** Rule `CONTACT`. A large statement line, then the three contact methods as a spec table
with mono values that are links where a link makes sense, then the two calls to action, then GitHub
and LinkedIn as square hairline buttons. The section no longer needs its own dark treatment.

**Footer.** A single mono row: monogram, copyright, and a back-to-top control.

## 5. Technical plan

### 5.1 Dependencies

| Change | Reason |
|---|---|
| `framer-motion@11` → `motion@12` | Same library, renamed. react-bits imports `motion`; keeping both ships two copies of the animation runtime. Imports move from `framer-motion` to `motion/react`. |
| `+ next-themes` | Class-based theme switching with no flash of the wrong theme on first paint. |
| `+ @radix-ui/react-dialog` | Arrives with `shadcn add dialog`. |
| `+ ogl` | WebGL renderer used by `Scanner`. Roughly 30KB gzipped, loaded only by the hero. |
| `clsx`, `tailwind-merge` | Kept — shadcn's `cn` helper uses them. |

No GSAP dependency is added; the three-and-a-half-megabyte `three.js` react-bits variants
(`Beams`, `Silk`, `GridScan`) are deliberately not used.

### 5.2 Order of operations

`shadcn init` overwrites `globals.css` and `tailwind.config.ts` with its own token set, so it must
run **before** the design tokens are written, not after.

1. `npx shadcn@latest init` — creates `components.json`, rewrites `globals.css` and
   `tailwind.config.ts`.
2. Replace the generated token set with the palette in §3.1; set `darkMode: "class"`; register the
   two font families.
3. `npx shadcn@latest add dialog`.
4. Add the four react-bits components via
   `npx shadcn@latest add https://reactbits.dev/r/<Name>-TS-TW.json` into `components/reactbits/`.
5. Migrate `framer-motion` to `motion` across `Reveal.tsx` and `ProjectModal.tsx`.
6. Swap the fonts in `app/layout.tsx`; add the theme provider.
7. Build the shared primitives: `Rule`, `SpecTable`, `Chip`, `ThemeToggle`.
8. Rewrite the eight section components.
9. Verification pass (§6).

### 5.3 Files

**New:** `components/ui/Rule.tsx`, `components/ui/SpecTable.tsx`, `components/ui/Chip.tsx`,
`components/ui/ThemeToggle.tsx`, `components/ui/dialog.tsx` (shadcn), `components/reactbits/*`,
`components.json`.

**Rewritten:** all eight section components, `app/globals.css`, `tailwind.config.ts`,
`app/layout.tsx`, `components/ui/Section.tsx` (variant system replaced by the rule system),
`components/ui/Reveal.tsx` (import and reduced-motion handling).

**Untouched:** `data/profile.ts`, `data/skills.ts`, `data/projects.ts`, `data/experiences.ts`,
`components/icons/BrandIcons.tsx`, `lib/utils.ts`, `public/`.

## 6. Acceptance criteria

1. `npm run build` succeeds with no new warnings.
2. Every text/background pair reaches WCAG AA in both themes, with the orange-on-light and
   teal-on-light cases checked explicitly against the `-text` token values.
3. The theme toggle persists across reloads and produces no flash of the wrong theme on first paint.
4. Under `prefers-reduced-motion: reduce`: `Scanner` is not mounted at all and a static gradient
   stands in, `CountUp` shows its final value, `BlurText` shows plain text, `Reveal` does not
   transform.
5. Every interactive element is reachable by keyboard and shows a visible `signal` focus ring. The
   dialog traps focus, closes on `Escape`, and restores focus to the card that opened it.
6. The hero WebGL canvas stops drawing when scrolled out of view, and is loaded via `next/dynamic`
   with `ssr: false` so `ogl` stays out of the server bundle and the initial payload.
7. No horizontal scrolling at 320px width; layout holds at 320 / 768 / 1440.
8. All counts in section rules are derived from the data arrays.
9. `data/*.ts` is byte-identical to its state before this work.

## 7. Out of scope

Content changes, a CV file, project screenshots, an Open Graph image, a blog, internationalisation,
and analytics. The site remains a single static page with no backend.
