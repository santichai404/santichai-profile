# Instrument Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the templated look of the santichai-profile portfolio with the "Instrument" design — a dark-first instrument-panel language — without changing a byte of its content.

**Architecture:** A CSS custom-property palette in `app/globals.css` is the single source of truth for colour; Tailwind reads it through `rgb(var(--token) / <alpha-value>)`, `next-themes` swaps it by toggling a `.light` class, and a Node script parses the same file to assert WCAG contrast. Three shared primitives (`Rule`, `Chip`, `SpecTable`) carry the visual language, and each of the eight section components is rewritten on top of them. Four react-bits components are vendored in for motion.

**Tech Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS 3 · motion 12 · next-themes · Radix Dialog (via shadcn) · ogl (via react-bits `Scanner`)

**Spec:** `docs/superpowers/specs/2026-08-12-instrument-redesign-design.md`

## Global Constraints

- `data/profile.ts`, `data/skills.ts`, `data/projects.ts`, `data/experiences.ts` must be **byte-identical** at the end of this work. No content changes.
- Dark is the default theme. Never read the OS preference for the initial theme (`enableSystem={false}`).
- Every text/background pair must reach WCAG AA — 4.5:1 for body text, 3:1 for text 18px and above or bold, and 3:1 for the focus ring against its ground.
- A colour used as a fill and the same colour used as text are **different tokens**: `--signal` / `--signal-ink`, `--data` / `--data-ink`.
- The primary button is `bg-signal` with `text-on-signal` (`#0B1014`). Never white text on the signal colour.
- Monospace is rationed: labels, numbers, dates, stack chips, and nav items only. All prose is IBM Plex Sans.
- Counts shown in section rules are derived from `.length` on the data arrays. Never hardcode a count.
- Under `prefers-reduced-motion: reduce`, `Scanner` is not mounted, `CountUp` renders its final value, `BlurText` renders plain text, and `Reveal` renders without transform.
- No GSAP. No `three.js`. The only new runtime dependencies are `motion`, `next-themes`, `@radix-ui/react-dialog`, and `ogl`.

### Token naming

The spec names the foreground token `text` and its text-safe variants `signal-text` / `data-text`. In
Tailwind a colour key named `text` produces the class `text-text`, so the implementation renames
these three. **This mapping is authoritative for all tasks:**

| Spec name | CSS variable | Tailwind class |
|---|---|---|
| `text` | `--ink` | `text-ink` / `bg-ink` |
| `signal-text` | `--signal-ink` | `text-signal-ink` |
| `data-text` | `--data-ink` | `text-data-ink` |

### Deviation from spec §5.2

The spec sequences `npx shadcn@latest init` first and then repairs the files it overwrites. `init` is
interactive and cannot run unattended, and the repair step is pure risk. Instead `components.json` is
written by hand in Task 1. `shadcn add` only needs that file to exist, so the outcome is the same
with no overwrite to undo.

### Verification approach

This repository has no test runner and the change is almost entirely visual, so a component test
suite would cost more than it catches. Verification is instead:

- `node scripts/check-contrast.mjs` — real assertions over the real palette, red-then-green in Task 1
- `npx tsc --noEmit` — every task
- `npm run lint` and `npm run build` — every task
- named manual checks at 320 / 768 / 1440 px, listed per task

If a test runner is wanted later, the contrast script is the natural first thing to port.

---

## File Structure

**Create**

| File | Responsibility |
|---|---|
| `components.json` | shadcn CLI configuration; hand-written |
| `scripts/check-contrast.mjs` | Parses `globals.css`, asserts every AA pair |
| `components/theme/ThemeProvider.tsx` | `next-themes` wrapper, dark by default |
| `components/ui/Rule.tsx` | The hairline section rule — the page's signature device |
| `components/ui/Chip.tsx` | Bordered mono chip for stack tags |
| `components/ui/SpecTable.tsx` | Label/value rows with hairlines |
| `components/ui/ThemeToggle.tsx` | Light/dark switch |
| `components/ui/dialog.tsx` | shadcn Dialog, restyled to the palette |
| `components/ProjectDialog.tsx` | Project detail dialog, replaces `ProjectModal.tsx` |
| `components/reactbits/Scanner/Scanner.tsx` | Hero background (vendored) |
| `components/reactbits/BlurText/BlurText.tsx` | Hero name reveal (vendored) |
| `components/reactbits/CountUp/CountUp.tsx` | Readout numbers (vendored) |
| `components/reactbits/SpotlightCard/SpotlightCard.tsx` | Project cards (vendored) |

**Rewrite:** `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`, `components/ui/Section.tsx`, `components/ui/Reveal.tsx`, and all eight section components.

**Delete:** `components/ProjectModal.tsx` (replaced by `ProjectDialog.tsx`).

**Do not touch:** `data/*.ts`, `lib/utils.ts`, `components/icons/BrandIcons.tsx`, `public/`, `components/ui/Container.tsx`.

---

## Task 1: Foundation — dependencies, palette, fonts, theme

Everything downstream needs the palette, the fonts, and the vendored components. The existing
section components keep their old class names through this task and stop being styled by them; that
is expected and is repaired section by section in Tasks 3–9. The site builds and runs throughout.

**Files:**
- Modify: `package.json`
- Create: `components.json`
- Create: `scripts/check-contrast.mjs`
- Rewrite: `app/globals.css`, `tailwind.config.ts`, `app/layout.tsx`
- Create: `components/theme/ThemeProvider.tsx`
- Create: `components/reactbits/{Scanner,BlurText,CountUp,SpotlightCard}/*.tsx`
- Create: `components/ui/dialog.tsx`
- Modify: `components/ui/Reveal.tsx:3`, `components/ProjectModal.tsx:4` (import path only)

**Interfaces:**
- Consumes: nothing.
- Produces: the Tailwind colour keys `ground`, `panel`, `panel-2`, `line`, `line-strong`, `ink`, `muted`, `signal`, `signal-ink`, `data`, `data-ink`, `on-signal`; the utility classes `.label`, `.nums`, `.focus-ring`; the font variables `--font-plex-sans` and `--font-plex-mono`; `ThemeProvider`; and default-exported `Scanner`, `BlurText`, `CountUp`, `SpotlightCard` under `@/components/reactbits/<Name>/<Name>`.

- [ ] **Step 1: Swap the animation library and add the new dependencies**

`framer-motion` v11 and `motion` v12 are the same library either side of a rename. react-bits imports
`motion/react`; keeping both would ship two copies of the animation runtime.

```bash
npm uninstall framer-motion
npm install motion@^12.23.12 next-themes@^0.4.4 ogl@^1.0.11
```

- [ ] **Step 2: Repoint the two existing `framer-motion` imports**

Only the import specifier changes; the API is identical.

In `components/ui/Reveal.tsx` line 3 and `components/ProjectModal.tsx` line 4, replace:

```ts
from "framer-motion"
```

with:

```ts
from "motion/react"
```

- [ ] **Step 3: Verify the swap compiles**

Run: `npx tsc --noEmit`
Expected: no errors. If `motion/react` cannot be resolved, the install in Step 1 did not complete.

- [ ] **Step 4: Write `components.json` by hand**

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "slate",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

- [ ] **Step 5: Add the Radix dialog and the four react-bits components**

```bash
npx shadcn@latest add dialog --yes --overwrite
npx shadcn@latest add https://reactbits.dev/r/Scanner-TS-TW.json --yes --overwrite
npx shadcn@latest add https://reactbits.dev/r/BlurText-TS-TW.json --yes --overwrite
npx shadcn@latest add https://reactbits.dev/r/CountUp-TS-TW.json --yes --overwrite
npx shadcn@latest add https://reactbits.dev/r/SpotlightCard-TS-TW.json --yes --overwrite
```

The react-bits items land as `components/<Name>/<Name>.tsx`. Move them under a single folder:

```bash
mkdir -p components/reactbits
git mv components/Scanner components/reactbits/Scanner
git mv components/BlurText components/reactbits/BlurText
git mv components/CountUp components/reactbits/CountUp
git mv components/SpotlightCard components/reactbits/SpotlightCard
```

- [ ] **Step 6: Mark the vendored components as client components**

None of the four ship a `"use client"` directive, and all four use hooks and browser APIs. Add this
as the first line of each of the four `.tsx` files:

```tsx
"use client";
```

- [ ] **Step 7: Write the contrast checker — before the palette exists**

Create `scripts/check-contrast.mjs`:

```js
import { readFileSync } from "node:fs";

const CSS_PATH = new URL("../app/globals.css", import.meta.url);
const css = readFileSync(CSS_PATH, "utf8");

/** Pull the `--name: R G B;` triplets out of one selector block. */
function palette(selector, pattern) {
  const match = css.match(new RegExp(`${pattern}\\s*\\{([^}]*)\\}`, "m"));
  if (!match) {
    throw new Error(`palette block "${selector}" not found in app/globals.css`);
  }
  const tokens = {};
  for (const [, name, r, g, b] of match[1].matchAll(
    /--([\w-]+):\s*(\d+)\s+(\d+)\s+(\d+)\s*;/g
  )) {
    tokens[name] = [Number(r), Number(g), Number(b)];
  }
  return tokens;
}

const channel = (c) => {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const luminance = ([r, g, b]) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const hex = ([r, g, b]) =>
  "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();

// [foreground, background, minimum ratio, why]
const PAIRS = [
  ["ink", "ground", 4.5, "body text on the page"],
  ["ink", "panel", 4.5, "body text on cards"],
  ["muted", "ground", 4.5, "secondary prose on the page"],
  ["muted", "panel", 4.5, "secondary prose on cards"],
  ["signal-ink", "ground", 4.5, "signal used as text"],
  ["signal-ink", "panel", 4.5, "signal used as text on cards"],
  ["data-ink", "ground", 4.5, "readout numbers on the page"],
  ["data-ink", "panel", 4.5, "readout numbers on cards"],
  ["on-signal", "signal", 4.5, "primary button label on its fill"],
  ["signal", "ground", 3.0, "focus ring against the page"],
];

let failed = 0;
for (const [selector, pattern] of [[":root (dark)", ":root"], [".light", "\\.light"]]) {
  const tokens = palette(selector, pattern);
  console.log(`\n${selector}`);
  for (const [fg, bg, min, why] of PAIRS) {
    if (!tokens[fg] || !tokens[bg]) {
      console.log(`  MISSING  --${fg} or --${bg}`);
      failed++;
      continue;
    }
    const ratio = contrast(tokens[fg], tokens[bg]);
    const ok = ratio >= min;
    if (!ok) failed++;
    console.log(
      `  ${ok ? "pass" : "FAIL"}  ${ratio.toFixed(2).padStart(5)}:1  (min ${min})  ` +
        `${fg} ${hex(tokens[fg])} on ${bg} ${hex(tokens[bg])} — ${why}`
    );
  }
}

if (failed > 0) {
  console.error(`\n${failed} contrast check(s) failed`);
  process.exit(1);
}
console.log("\nAll contrast checks passed.");
```

- [ ] **Step 8: Run it and watch it fail**

Run: `node scripts/check-contrast.mjs`
Expected: FAIL — `Error: palette block ":root (dark)" not found in app/globals.css`. The current
`globals.css` has no token block, which is exactly what this task adds.

- [ ] **Step 9: Write the palette**

Replace the whole of `app/globals.css`. Values are channel triplets so Tailwind's `<alpha-value>`
works (`bg-signal/10` and the like); the hex is kept in a comment for readability. The old
`.typing-cursor` utility and its keyframes go — the typing effect is removed.

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  /* Instrument palette.
     Channel triplets, not hex, so Tailwind's <alpha-value> works.
     Dark is the default; .light overrides it. */
  :root {
    --ground: 11 16 20; /* #0B1014 */
    --panel: 18 26 32; /* #121A20 */
    --panel-2: 24 35 43; /* #18232B */
    --line: 30 42 51; /* #1E2A33 */
    --line-strong: 43 58 69; /* #2B3A45 */
    --ink: 220 229 234; /* #DCE5EA */
    --muted: 120 137 148; /* #788994 */
    --signal: 255 107 53; /* #FF6B35 */
    --signal-ink: 255 107 53; /* #FF6B35 */
    --data: 95 211 196; /* #5FD3C4 */
    --data-ink: 95 211 196; /* #5FD3C4 */
    --on-signal: 11 16 20; /* #0B1014 */
  }

  .light {
    --ground: 244 246 247; /* #F4F6F7 */
    --panel: 255 255 255; /* #FFFFFF */
    --panel-2: 237 241 243; /* #EDF1F3 */
    --line: 220 227 230; /* #DCE3E6 */
    --line-strong: 195 206 212; /* #C3CED4 */
    --ink: 11 16 20; /* #0B1014 */
    --muted: 90 107 117; /* #5A6B75 */
    --signal: 229 80 27; /* #E5501B */
    --signal-ink: 194 65 12; /* #C2410C */
    --data: 13 114 104; /* #0D7268 */
    --data-ink: 13 114 104; /* #0D7268 */
    --on-signal: 11 16 20; /* #0B1014 */
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-ground font-sans text-ink antialiased;
  }

  ::selection {
    background: rgb(var(--signal) / 0.25);
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
  }
}

@layer utilities {
  /* Mono label. Sets no colour — callers pick text-muted or text-signal-ink,
     otherwise the two colour utilities collide unpredictably. */
  .label {
    @apply font-mono text-[10px] font-medium uppercase tracking-[0.16em];
  }

  .nums {
    font-variant-numeric: tabular-nums;
  }

  .focus-ring {
    @apply outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ground;
  }
}
```

- [ ] **Step 10: Run the checker again**

Run: `node scripts/check-contrast.mjs`
Expected: PASS — twenty lines of `pass`, then `All contrast checks passed.` Every ratio should land
between 3.5 and 15. If any line reads `FAIL`, the palette is wrong, not the script.

- [ ] **Step 11: Rewrite the Tailwind config**

Replace the whole of `tailwind.config.ts`. The old palette keys (`background`, `surface`, `primary`,
`accent`, `border`) are gone; the old components still reference them and will render unstyled until
their task rewrites them.

```ts
import type { Config } from "tailwindcss";

/** Reads a CSS custom property while keeping Tailwind's opacity modifiers working. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: token("ground"),
        panel: token("panel"),
        "panel-2": token("panel-2"),
        line: token("line"),
        "line-strong": token("line-strong"),
        ink: token("ink"),
        muted: token("muted"),
        signal: token("signal"),
        "signal-ink": token("signal-ink"),
        data: token("data"),
        "data-ink": token("data-ink"),
        "on-signal": token("on-signal"),
      },
      fontFamily: {
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1120px",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
        "fade-out": { from: { opacity: "1" }, to: { opacity: "0" } },
        "panel-in": {
          from: { opacity: "0", transform: "translateY(8px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "panel-out": {
          from: { opacity: "1", transform: "translateY(0) scale(1)" },
          to: { opacity: "0", transform: "translateY(8px) scale(0.98)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.2s ease-out",
        "fade-out": "fade-out 0.15s ease-in",
        "panel-in": "panel-in 0.2s ease-out",
        "panel-out": "panel-out 0.15s ease-in",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 12: Write the theme provider**

Create `components/theme/ThemeProvider.tsx`:

```tsx
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
```

`enableSystem={false}` is deliberate: this is a dark-first site, so a visitor on a light OS still
lands on dark and opts out by choice.

- [ ] **Step 13: Swap the fonts and mount the provider**

In `app/layout.tsx`, replace the Poppins import and the `<html>`/`<body>` markup. Everything else in
the file — the `metadata` object and `personJsonLd` — is unchanged.

```tsx
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});
```

```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

`suppressHydrationWarning` is required: `next-themes` writes the theme class onto `<html>` before
React hydrates, so server and client markup differ by design on that one element.

- [ ] **Step 14: Restyle the shadcn dialog to the palette**

`shadcn add dialog` generates classes from its own token set (`bg-background`, `text-foreground`,
`animate-in`) which do not exist in this config. In `components/ui/dialog.tsx`, replace the
`DialogOverlay` and `DialogContent` class strings with these, leaving the component structure alone:

```tsx
// DialogOverlay
className={cn(
  "fixed inset-0 z-50 bg-ground/80 backdrop-blur-sm",
  "data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
  className
)}
```

```tsx
// DialogContent
className={cn(
  "fixed left-1/2 top-1/2 z-50 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2",
  "border border-line bg-panel p-6 shadow-2xl sm:p-8",
  "data-[state=open]:animate-panel-in data-[state=closed]:animate-panel-out",
  className
)}
```

Then check the rest of the file for any remaining `bg-background`, `text-foreground`,
`text-muted-foreground`, `ring-offset-background`, or `animate-in`/`animate-out` class and replace
them with `bg-panel`, `text-ink`, `text-muted`, `ring-offset-ground`, and the animations above.

- [ ] **Step 15: Verify the foundation**

```bash
node scripts/check-contrast.mjs
npx tsc --noEmit
npm run lint
npm run build
```

Expected: all four succeed. Then `npm run dev` and confirm in the browser that the page background
is `#0B1014` and the body text is light — the sections themselves will look wrong, because their
class names no longer resolve. That is the expected mid-migration state.

- [ ] **Step 16: Commit**

```bash
git add -A
git commit -m "feat: add Instrument palette, fonts, theming and vendored motion components

Replaces the Poppins/blue token set with the Instrument palette, driven by
CSS custom properties so one source of truth serves Tailwind, next-themes
and the contrast checker. Adds the four react-bits components and the
Radix dialog, restyled to the palette.

Section components are intentionally left unstyled until their own tasks.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 2: Shared primitives

Three small components carry the whole visual language. Building them before any section keeps the
sections thin and stops the rule markup being copy-pasted eight times.

**Files:**
- Create: `components/ui/Rule.tsx`, `components/ui/Chip.tsx`, `components/ui/SpecTable.tsx`, `components/ui/ThemeToggle.tsx`
- Rewrite: `components/ui/Section.tsx`, `components/ui/Reveal.tsx`

**Interfaces:**
- Consumes: the Tailwind keys and utilities from Task 1; `cn` from `@/lib/utils`.
- Produces:
  - `Rule({ label: string; count?: string; className?: string })`
  - `Chip({ children: React.ReactNode; className?: string })`
  - `SpecTable({ rows: SpecRow[]; className?: string })` where `type SpecRow = { label: string; value: React.ReactNode }`
  - `ThemeToggle()`
  - `Section({ id: string; label: string; count?: string; heading?: string; tone?: "ground" | "panel"; children: React.ReactNode })`
  - `Reveal({ children: React.ReactNode; className?: string; delay?: number })`

- [ ] **Step 1: Write `Rule`**

Create `components/ui/Rule.tsx`. This is the device that makes eight sections read as one instrument.

```tsx
import { cn } from "@/lib/utils";

export function Rule({
  label,
  count,
  className,
}: {
  label: string;
  count?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3 sm:gap-4", className)}>
      <span aria-hidden="true" className="h-px w-5 shrink-0 bg-line" />
      <span className="label shrink-0 text-signal-ink">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      {count ? (
        <span className="label nums shrink-0 text-muted">{count}</span>
      ) : null}
      <span aria-hidden="true" className="h-px w-5 shrink-0 bg-line" />
    </div>
  );
}
```

- [ ] **Step 2: Write `Chip`**

Create `components/ui/Chip.tsx`.

```tsx
import { cn } from "@/lib/utils";

export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border border-line px-2 py-1",
        "font-mono text-[10px] tracking-[0.04em] text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 3: Write `SpecTable`**

Create `components/ui/SpecTable.tsx`. Six label/value pairs are a table, not six cards — this
replaces the About card grid.

```tsx
import { cn } from "@/lib/utils";

export type SpecRow = {
  label: string;
  value: React.ReactNode;
};

export function SpecTable({
  rows,
  className,
}: {
  rows: SpecRow[];
  className?: string;
}) {
  return (
    <dl className={cn("border-t border-line", className)}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[minmax(88px,28%)_1fr] gap-4 border-b border-line py-3.5"
        >
          <dt className="label pt-1 text-muted">{row.label}</dt>
          <dd className="text-sm leading-relaxed text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
```

- [ ] **Step 4: Write `ThemeToggle`**

Create `components/ui/ThemeToggle.tsx`. The `mounted` guard exists because the resolved theme is
unknown during server render; without it the icon flips after hydration and React warns.

```tsx
"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme !== "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Switch theme"
      }
      className="focus-ring inline-flex h-9 w-9 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
    >
      {mounted && isDark ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}
```

- [ ] **Step 5: Rewrite `Section`**

Replace `components/ui/Section.tsx` entirely. The old `default`/`tinted`/`dark` variant system is
gone — the whole site is dark now, so separation comes from the rule plus a two-tone alternation.

```tsx
import { Container } from "./Container";
import { Rule } from "./Rule";
import { Reveal } from "./Reveal";

export function Section({
  id,
  label,
  count,
  heading,
  tone = "ground",
  children,
}: {
  id: string;
  label: string;
  count?: string;
  heading?: string;
  tone?: "ground" | "panel";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={tone === "panel" ? "bg-panel" : "bg-ground"}>
      <Container className="py-20 sm:py-28">
        <Reveal>
          <Rule label={label} count={count} />
          {heading ? (
            <h2 className="mt-7 max-w-[22ch] text-balance text-[clamp(26px,4.5vw,36px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              {heading}
            </h2>
          ) : null}
        </Reveal>
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 6: Rewrite `Reveal` with a reduced-motion path**

Replace `components/ui/Reveal.tsx`. `useReducedMotion` comes from `motion/react`, so no new hook is
needed.

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 7: Verify**

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Expected: all succeed. The primitives have no consumers yet, so nothing changes visually.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add Rule, Chip, SpecTable and ThemeToggle primitives

Rule is the hairline device every section opens with; SpecTable replaces
card grids for label/value data. Section drops its three-variant system
for a two-tone alternation, and Reveal now short-circuits under
prefers-reduced-motion.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 3: Navbar

**Files:**
- Rewrite: `components/Navbar.tsx`

**Interfaces:**
- Consumes: `Container`, `ThemeToggle`, `cn`, `profile`.
- Produces: `Navbar()`.

- [ ] **Step 1: Rewrite the component**

Replace `components/Navbar.tsx` entirely. The nav links become mono; the monogram gains a status
lamp; the mobile menu becomes a full panel with section indices.

```tsx
"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { Container } from "./ui/Container";
import { ThemeToggle } from "./ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const monogram = `${profile.firstName[0]}${profile.lastName[0]}`;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-ground/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="focus-ring inline-flex items-center gap-2 font-mono text-sm font-medium tracking-[0.1em] text-ink"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-signal"
          />
          {monogram}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring label text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="/cv.pdf"
            download
            className="focus-ring hidden items-center gap-2 bg-signal px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-signal transition-opacity hover:opacity-90 md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focus-ring inline-flex h-9 w-9 items-center justify-center border border-line text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-b border-line bg-ground md:hidden">
          <Container className="flex flex-col py-2">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring flex items-baseline gap-4 border-b border-line py-4 text-lg font-medium text-ink last:border-b-0"
              >
                <span className="label nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            ))}
            <a
              href="/cv.pdf"
              download
              onClick={() => setOpen(false)}
              className="focus-ring mt-4 mb-2 inline-flex items-center justify-center gap-2 bg-signal px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-signal"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then `npm run dev` and check, at 320px and at 1440px:
- the bar is transparent at the top of the page and gains a hairline and blur after scrolling 20px
- `Tab` reaches the monogram, every nav link, the theme toggle, and the CV button, each showing an orange ring
- the theme toggle flips the whole page and the choice survives a reload
- at 320px the menu button opens a panel with `01`–`05` indices and no horizontal scrollbar appears

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: rebuild navbar in the Instrument language

Mono nav labels, a status lamp beside the monogram, the theme toggle, and
a mobile panel with section indices.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 4: Hero

The largest task: the `Scanner` background, the name reveal, the readout strip, and the portrait
frame that replaces the circular avatar.

**Files:**
- Rewrite: `components/Hero.tsx`

**Interfaces:**
- Consumes: `Container`, `Rule`, vendored `Scanner` / `BlurText` / `CountUp`, `profile`, `projects`.
- Produces: `Hero()`.

- [ ] **Step 1: Rewrite the component**

Replace `components/Hero.tsx` entirely.

```tsx
"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Download, Mail } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Container } from "./ui/Container";
import { Rule } from "./ui/Rule";
import BlurText from "./reactbits/BlurText/BlurText";
import CountUp from "./reactbits/CountUp/CountUp";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

// ogl is ~30KB and only ever runs in the browser; keep it out of the server
// bundle and off the critical path.
const Scanner = dynamic(() => import("./reactbits/Scanner/Scanner"), {
  ssr: false,
});

export function Hero() {
  const reduceMotion = useReducedMotion();
  const shipped = projects.length;

  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden pt-16"
    >
      {reduceMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_70%_0%,rgb(var(--data)/0.10),transparent_60%)]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(120%_85%_at_65%_25%,black,transparent_72%)]"
        >
          <Scanner
            color1="#0B1014"
            color2="#5FD3C4"
            color3="#FF6B35"
            opacity={0.55}
            brightness={0.7}
            sweepSpeed={0.25}
            scanDirection="horizontal"
            scanline
            grain
            grainIntensity={0.04}
            vignette={0.4}
            mouseInteraction={false}
          />
        </div>
      )}

      <Container className="relative grid grid-cols-1 items-center gap-12 py-20 md:grid-cols-[1.35fr_1fr] md:gap-16">
        <div className="order-2 md:order-1">
          <Rule label="Profile / BKK" count="● Available" />

          <h1 className="mt-8 text-[clamp(40px,9vw,76px)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            {reduceMotion ? (
              profile.name
            ) : (
              <BlurText
                text={profile.name}
                animateBy="words"
                direction="top"
                delay={120}
                stepDuration={0.4}
              />
            )}
          </h1>

          <p className="label mt-5 text-data-ink">{profile.role}</p>

          <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted sm:text-lg">
            {profile.tagline}
          </p>

          <dl className="mt-10 grid grid-cols-3 gap-px border border-line bg-line">
            <div className="bg-ground px-4 py-3.5">
              <dt className="label text-muted">Experience</dt>
              <dd className="nums mt-1.5 font-mono text-lg font-medium text-ink sm:text-xl">
                {profile.experience.replace(" years", "")}{" "}
                <span className="label text-muted">Yrs</span>
              </dd>
            </div>
            <div className="bg-ground px-4 py-3.5">
              <dt className="label text-muted">Shipped</dt>
              <dd
                className="nums mt-1.5 font-mono text-lg font-medium text-ink sm:text-xl"
                aria-label={`${shipped} projects`}
              >
                <span aria-hidden="true">
                  {shipped < 10 ? "0" : ""}
                  {reduceMotion ? shipped : <CountUp to={shipped} duration={1.4} />}
                </span>{" "}
                <span className="label text-muted">Proj</span>
              </dd>
            </div>
            <div className="bg-ground px-4 py-3.5">
              <dt className="label text-muted">Base</dt>
              <dd className="nums mt-1.5 font-mono text-lg font-medium text-ink sm:text-xl">
                BKK <span className="label text-muted">+7</span>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/cv.pdf"
              download
              className="focus-ring inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-on-signal transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-line-strong hover:bg-panel"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center md:order-2">
          <div className="group relative w-56 sm:w-72 md:w-full md:max-w-xs">
            {/* Crop marks — the instrument-panel replacement for a ring. */}
            <span
              aria-hidden="true"
              className="absolute -left-2 -top-2 h-5 w-5 border-l border-t border-line-strong"
            />
            <span
              aria-hidden="true"
              className="absolute -right-2 -top-2 h-5 w-5 border-r border-t border-line-strong"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-2 -left-2 h-5 w-5 border-b border-l border-line-strong"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-2 -right-2 h-5 w-5 border-b border-r border-line-strong"
            />
            <div className="relative aspect-[4/5] overflow-hidden border border-line bg-panel">
              <Image
                src="/profile.jpg"
                alt={`${profile.name} — ${profile.role}`}
                fill
                sizes="(min-width: 768px) 320px, 288px"
                className="object-cover saturate-[0.25] transition-[filter] duration-500 group-hover:saturate-100 group-focus-within:saturate-100 motion-reduce:transition-none"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Confirm the canvas stops when off-screen**

Read `components/reactbits/Scanner/Scanner.tsx` and find its `requestAnimationFrame` loop. If it
does not already gate on visibility, wrap the loop body so it skips work when the canvas is out of
view. Add near the other refs:

```tsx
const visibleRef = useRef(true);
```

and inside the existing `useEffect`, before the loop starts:

```tsx
const observer = new IntersectionObserver(
  ([entry]) => {
    visibleRef.current = entry.isIntersecting;
  },
  { threshold: 0 }
);
observer.observe(container);
```

then make the first line of the frame callback:

```tsx
if (!visibleRef.current) return;
```

and add `observer.disconnect();` to the effect's cleanup, next to the existing teardown.

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

If TypeScript rejects any `Scanner` prop, read the `ScannerProps` interface in the vendored file and
drop the prop rather than casting.

Then `npm run dev` and check:
- the name animates in once and then holds; the shipped count runs up to `09`
- the portrait is a rectangle with four corner marks, desaturated, returning to colour on hover
- with "reduce motion" enabled in the OS, no canvas is created, the count reads `09` immediately, and the name renders as plain text
- scroll past the hero and confirm in DevTools' performance panel that frames stop being drawn
- both themes: the readout numbers and the two buttons stay legible

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: rebuild hero with Scanner background and instrument readout

Replaces the typing effect and circular avatar with a one-shot blur
reveal, a three-cell readout whose project count derives from the data,
and a rectangular portrait with crop marks. Scanner is client-only,
skipped entirely under reduced motion, and pauses when off-screen.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 5: About

**Files:**
- Rewrite: `components/About.tsx`

**Interfaces:**
- Consumes: `Section`, `Reveal`, `SpecTable` + `SpecRow`, `profile`.
- Produces: `About()`.

- [ ] **Step 1: Rewrite the component**

Replace `components/About.tsx` entirely. The six lucide-iconed cards become one spec table; the
icons go, because a label already says what each row is.

```tsx
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { SpecTable, type SpecRow } from "./ui/SpecTable";
import { profile } from "@/data/profile";

const facts: SpecRow[] = [
  { label: "Experience", value: profile.experience },
  { label: "Age", value: `${profile.age} years` },
  { label: "Nationality", value: profile.nationality },
  { label: "Availability", value: profile.availability },
  { label: "Location", value: profile.location },
  { label: "Education", value: profile.education },
];

export function About() {
  return (
    <Section id="about" label="About" heading="A bit about me" tone="ground">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <p className="max-w-[60ch] text-base leading-[1.7] text-muted sm:text-lg">
            {profile.summary}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <SpecTable rows={facts} />
        </Reveal>
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then in the browser: the section opens with `─ ABOUT ─────`, the prose sits at roughly 60 characters,
and the six facts are hairline-separated rows with mono labels in both themes.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: rebuild about as prose and a spec table

Six label/value pairs are a table, not six cards.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 6: Skills

**Files:**
- Rewrite: `components/Skills.tsx`

**Interfaces:**
- Consumes: `Section`, `Reveal`, `Chip`, `skillCategories`.
- Produces: `Skills()`.

- [ ] **Step 1: Rewrite the component**

Replace `components/Skills.tsx` entirely. The five cards become a matrix: a fixed mono label column
and skills flowing right. The `iconMap` and its five lucide imports are deleted — the row label is
the identifier now. `SkillCategory["iconName"]` is no longer referenced, but `data/skills.ts` keeps
the field; the data file is not modified.

```tsx
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Chip } from "./ui/Chip";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <Section
      id="skills"
      label="Stack"
      count={`${String(skillCategories.length).padStart(2, "0")} Categories`}
      heading="Technologies I work with"
      tone="panel"
    >
      <div className="border-t border-line">
        {skillCategories.map((category, index) => (
          <Reveal key={category.name} delay={index * 0.04}>
            <div className="grid grid-cols-1 gap-3 border-b border-line py-5 sm:grid-cols-[minmax(120px,20%)_1fr] sm:gap-6 sm:py-6">
              <div className="flex items-baseline gap-3">
                <span className="label nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="label text-signal-ink">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
```

The row index is meaningful here only as a register position, matching the readout language; it is
not claiming a ranking.

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then in the browser: the rule reads `─ STACK ───── 05 CATEGORIES ─`, and the count changes if a
category is added to `data/skills.ts` (add one temporarily, confirm `06`, then revert). At 320px the
label sits above its chips rather than beside them.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: rebuild skills as a matrix instead of a card grid

Fixed mono label column with skills flowing right. The category count in
the rule derives from the data.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 7: Experience

**Files:**
- Rewrite: `components/Experience.tsx`

**Interfaces:**
- Consumes: `Section`, `Reveal`, `Chip`, `experiences`.
- Produces: `Experience()`.

- [ ] **Step 1: Rewrite the component**

Replace `components/Experience.tsx` entirely. This is where `duties` finally appears — the field has
existed in `data/experiences.ts` since the site was built and has never been rendered.

```tsx
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Chip } from "./ui/Chip";
import { experiences } from "@/data/experiences";

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      count={`${String(experiences.length).padStart(2, "0")} Roles`}
      heading="Where I've worked"
      tone="ground"
    >
      <div className="relative">
        {/* Ruler rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-0 top-2 hidden w-px bg-line sm:block"
        />
        <div className="space-y-12 sm:space-y-16">
          {experiences.map((exp, index) => (
            <Reveal key={`${exp.company}-${exp.start}`} delay={index * 0.05}>
              <article className="relative sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2.5 hidden h-px w-5 bg-signal sm:block"
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(140px,22%)_1fr] sm:gap-6">
                  <p className="label nums text-muted">
                    {exp.start} — {exp.end}
                  </p>

                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-ink">
                      {exp.position}
                    </h3>
                    <p className="label mt-1.5 text-data-ink">{exp.company}</p>

                    <p className="mt-4 max-w-[62ch] text-sm leading-[1.7] text-muted">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {exp.duties.map((duty) => (
                        <li
                          key={duty}
                          className="flex max-w-[62ch] gap-3 text-sm leading-[1.65] text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-px w-3 shrink-0 bg-line-strong"
                          />
                          {duty}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5">
                      <p className="label mb-2.5 text-muted">Key projects</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.projects.map((project) => (
                          <Chip key={project}>{project}</Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then in the browser: three entries, each showing its duties (three, three, and three bullets
respectively), dates aligned in a mono column on desktop, and the rail with its orange tick marks
hidden below the `sm` breakpoint so nothing crowds a 320px screen.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: rebuild experience as a ruler timeline and surface duties

The duties field has been in data/experiences.ts since the start and was
never rendered. Dates now sit in a tabular mono column.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 8: Projects and the project dialog

**Files:**
- Rewrite: `components/Projects.tsx`
- Create: `components/ProjectDialog.tsx`
- Delete: `components/ProjectModal.tsx`

**Interfaces:**
- Consumes: `Section`, `Reveal`, `Chip`, vendored `SpotlightCard`, `components/ui/dialog`, `projects`, `Project`.
- Produces: `Projects()`, `ProjectDialog({ project: Project | null; onOpenChange: (open: boolean) => void })`.

- [ ] **Step 1: Write the dialog**

Create `components/ProjectDialog.tsx`. Radix supplies the focus trap, `Escape` handling, scroll lock,
and focus restoration that the hand-rolled modal never had.

```tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Chip } from "./ui/Chip";
import type { Project } from "@/data/projects";

export function ProjectDialog({
  project,
  onOpenChange,
}: {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      <DialogContent>
        {project ? (
          <>
            <DialogHeader className="space-y-0 text-left">
              <p className="label text-signal-ink">{project.category}</p>
              <DialogTitle className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
                {project.name}
              </DialogTitle>
              <DialogDescription className="label mt-2 text-muted">
                {project.company}
              </DialogDescription>
            </DialogHeader>

            <p className="mt-5 text-sm leading-[1.7] text-muted">
              {project.details}
            </p>

            <div className="mt-6 border-t border-line pt-4">
              <p className="label mb-2.5 text-muted">Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
```

If the generated `dialog.tsx` does not export `DialogDescription`, drop that import and render the
company in a plain `<p className="label mt-2 text-muted">`.

- [ ] **Step 2: Rewrite the projects grid**

Replace `components/Projects.tsx` entirely. `SpotlightCard` renders a `div`, so the interactive
element is a `button` filling it — the card must not become a clickable div.

```tsx
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Chip } from "./ui/Chip";
import { ProjectDialog } from "./ProjectDialog";
import SpotlightCard from "./reactbits/SpotlightCard/SpotlightCard";
import { projects, type Project } from "@/data/projects";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section
      id="projects"
      label="Selected work"
      count={`${String(projects.length).padStart(2, "0")} Projects`}
      heading="Things I've built"
      tone="panel"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const visibleTech = project.techStack.slice(0, 3);
          const overflow = project.techStack.length - visibleTech.length;

          return (
            <Reveal key={project.name} delay={index * 0.04}>
              <SpotlightCard
                className="group h-full rounded-none border border-line bg-ground p-0 transition-colors hover:border-line-strong"
                spotlightColor="rgba(255, 107, 53, 0.12)"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="focus-ring relative flex h-full w-full flex-col p-5 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 bottom-5 w-px scale-y-0 bg-signal transition-transform duration-300 group-hover:scale-y-100 group-focus-within:scale-y-100"
                  />

                  <span className="flex items-start justify-between gap-3">
                    <span className="label nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-signal-ink" />
                  </span>

                  <span className="label mt-4 block text-signal-ink">
                    {project.category}
                  </span>
                  <span className="mt-1.5 block text-lg font-semibold tracking-[-0.015em] text-ink">
                    {project.name}
                  </span>
                  <span className="mt-2.5 block flex-1 text-sm leading-[1.65] text-muted">
                    {project.description}
                  </span>

                  <span className="mt-5 flex flex-wrap gap-2">
                    {visibleTech.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                    {overflow > 0 ? <Chip>+{overflow}</Chip> : null}
                  </span>
                </button>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <ProjectDialog
        project={selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      />
    </Section>
  );
}
```

Every element inside the `button` is a `span`, not a `p` or `div` — block elements inside a button
are invalid HTML and React will warn during hydration.

- [ ] **Step 3: Delete the old modal**

```bash
git rm components/ProjectModal.tsx
```

- [ ] **Step 4: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then in the browser:
- the rule reads `─ SELECTED WORK ───── 09 PROJECTS ─`
- moving the cursor over a card lights it faintly orange; the left rail wipes in
- `Tab` to a card, press `Enter`: the dialog opens, `Tab` cycles inside it and never escapes to the page behind, `Escape` closes it, and focus returns to the card that opened it
- the page behind does not scroll while the dialog is open
- the dialog is legible in both themes and does not overflow at 320px

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: rebuild project cards on SpotlightCard and Radix dialog

Cards gain an index, a signal rail on hover and focus, and cursor-tracked
lighting. The hand-rolled modal is replaced by Radix, which brings the
focus trap and focus restoration it lacked.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 9: Contact and footer

**Files:**
- Rewrite: `components/Contact.tsx`, `components/Footer.tsx`

**Interfaces:**
- Consumes: `Section`, `Reveal`, `SpecTable` + `SpecRow`, `Container`, `GithubIcon`, `LinkedinIcon`, `profile`.
- Produces: `Contact()`, `Footer()`.

- [ ] **Step 1: Rewrite `Contact`**

Replace `components/Contact.tsx` entirely. The section no longer needs its own dark treatment — the
whole site is dark — so the white-on-slate overrides all go.

```tsx
import { Mail, Download } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { SpecTable, type SpecRow } from "./ui/SpecTable";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import { profile } from "@/data/profile";

const methods: SpecRow[] = [
  {
    label: "Email",
    value: (
      <a
        href={`mailto:${profile.email}`}
        className="focus-ring font-mono text-xs text-data-ink underline-offset-4 hover:underline"
      >
        {profile.email}
      </a>
    ),
  },
  {
    label: "Phone",
    value: (
      <a
        href={profile.phoneHref}
        className="focus-ring font-mono text-xs text-data-ink underline-offset-4 hover:underline"
      >
        {profile.phone}
      </a>
    ),
  },
  {
    label: "Location",
    value: <span className="font-mono text-xs text-muted">{profile.location}</span>,
  },
];

export function Contact() {
  return (
    <Section id="contact" label="Contact" tone="ground">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <div>
            <h2 className="max-w-[16ch] text-balance text-[clamp(28px,5vw,44px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              Open to new opportunities.
            </h2>
            <p className="mt-6 max-w-[52ch] text-base leading-[1.7] text-muted">
              Whether you have a question about a role, a project, or just want
              to say hi, I&apos;ll get back to you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="focus-ring inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-on-signal transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
              <a
                href="/cv.pdf"
                download
                className="focus-ring inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-line-strong hover:bg-panel"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <SpecTable rows={methods} />
            <div className="mt-6 flex gap-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Rewrite `Footer`**

Replace `components/Footer.tsx` entirely.

```tsx
import { ArrowUp } from "lucide-react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();
  const monogram = `${profile.firstName[0]}${profile.lastName[0]}`;

  return (
    <footer className="border-t border-line bg-ground">
      <Container className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
        <p className="label nums text-muted">
          {monogram} · © {year} {profile.name}
        </p>
        <div className="flex items-center gap-4">
          <p className="label text-muted">Built with Next.js</p>
          <a
            href="#home"
            aria-label="Back to top"
            className="focus-ring inline-flex h-8 w-8 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npx tsc --noEmit && npm run lint && npm run build
```

Then in the browser: the contact email and phone are links with visible focus rings, the social
buttons are squares, and the footer is a single mono row that wraps to two lines at 320px.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: rebuild contact and footer

Contact drops its bespoke dark treatment now that the whole site is dark,
and lists methods as a spec table with square social buttons.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Task 10: Cleanup and full verification

**Files:**
- Modify: `app/page.tsx` (only if a section import changed)
- Verify: everything

**Interfaces:**
- Consumes: all previous tasks.
- Produces: a releasable build.

- [ ] **Step 1: Find anything still referencing the old palette**

```bash
grep -rnE "bg-(background|surface|surface-tinted|surface-dark)|text-primary|bg-accent|accent-hover|border-border|text-slate-|bg-white/|shadow-card|typing-cursor|font-poppins" app components
```

Expected: no output. Any hit is a component that was missed — fix it with the tokens from Task 1
before continuing.

- [ ] **Step 2: Confirm no stale imports remain**

```bash
grep -rn "framer-motion\|ProjectModal\|from \"./ui/Section\"" app components
```

Expected: no `framer-motion`, no `ProjectModal`. `./ui/Section` hits are fine.

- [ ] **Step 3: Confirm the data files are untouched**

```bash
git diff --stat 4128482 -- data/
```

Expected: no output at all. `4128482` is the commit that preceded this work. If anything is listed,
revert it — the content was never in scope.

- [ ] **Step 4: Run the full check**

```bash
node scripts/check-contrast.mjs
npx tsc --noEmit
npm run lint
npm run build
```

Expected: four successes, no new warnings compared with the build recorded in commit `670f3d5`.

- [ ] **Step 5: Manual pass**

Run `npm run dev` and walk the page at 320px, 768px, and 1440px, in both themes:

1. No horizontal scrollbar at any width.
2. The theme toggle switches every section; reload keeps the choice; no light flash on load.
3. `Tab` from the top reaches every link, button, card, and the toggle, each with a visible orange
   ring, and the order matches the visual order.
4. Turn on "reduce motion" in the OS: no WebGL canvas exists in the hero, the count reads `09`
   immediately, the name is plain text, and sections appear without sliding.
5. Open a project, `Tab` around inside the dialog, press `Escape`, and confirm focus lands back on
   the card.
6. Every section rule shows a count that matches its data: `05 CATEGORIES`, `03 ROLES`,
   `09 PROJECTS`.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: verify Instrument redesign across themes and breakpoints

Contrast, typecheck, lint and build all pass; data files are unchanged
from 4128482.

Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>"
```

---

## Spec coverage

| Spec section | Task |
|---|---|
| §3.1 Colour, both themes, `-ink` variants, button rule | 1 |
| §3.2 Typography, IBM Plex pair, scale | 1, and applied in 3–9 |
| §3.3 Rule system, container, tone alternation | 2 |
| §3.4 Motion, four react-bits components, reduced motion | 1, 2, 4, 8 |
| §4 Navbar | 3 |
| §4 Hero, portrait frame | 4 |
| §4 About, spec table | 5 |
| §4 Skills, matrix | 6 |
| §4 Experience, ruler rail, `duties` | 7 |
| §4 Projects, §4 Project dialog | 8 |
| §4 Contact, §4 Footer | 9 |
| §5.1 Dependencies | 1 |
| §5.2 Order of operations | 1 (with the documented deviation) |
| §5.3 Files | all |
| §6 Acceptance criteria 1–9 | 10 |
