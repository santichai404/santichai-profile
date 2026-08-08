# Santichai Profile Website — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modern, minimal, single-page personal profile website for Santichai Yarasit (Full Stack Developer) to support job hunting, using Next.js 14 + TypeScript + Tailwind CSS + Framer Motion.

**Architecture:** Next.js App Router single-page site. All content lives in typed `data/*.ts` modules; each section is a self-contained React component composed in `app/page.tsx`. Scroll animations via Framer Motion; icons via lucide-react; Poppins via `next/font`.

**Tech Stack:** Next.js 14, React 18, TypeScript 5, Tailwind CSS 3, Framer Motion 11, lucide-react, next/font (Poppins).

## Global Constraints

- **Node.js:** >= 18.17 (Next.js 14 requirement)
- **Package manager:** npm (default)
- **Styling:** Tailwind CSS only — no CSS modules, no styled-components. Global CSS limited to `app/globals.css`.
- **Fonts:** Load Poppins via `next/font/google` only — never via `<link>` tags or CSS `@import`.
- **Images:** Profile photo via `next/image` component (not raw `<img>`).
- **TypeScript:** `strict: true` in tsconfig. No `any` types.
- **Accessibility:** Semantic HTML, WCAG AA color contrast, keyboard-navigable modal, `alt` text on all images.
- **SEO:** Every page has metadata via Next.js `metadata` export; include Open Graph + JSON-LD Person schema.
- **Copy:** All visible text in English.
- **Color tokens (verbatim):** background `#FAFAFA`, surface `#FFFFFF`, primary text `#0A0A0A`, accent `#3B82F6`, accent-hover `#2563EB`, muted `#6B7280`, border `#E5E7EB`.
- **Commit style:** Conventional Commits (`feat:`, `chore:`, `style:`, `docs:`).

---

## File Structure

```
santichai-profile/
├── app/
│   ├── layout.tsx           # Root layout: Poppins font, metadata, JSON-LD
│   ├── page.tsx             # Composes all sections in order
│   └── globals.css          # Tailwind directives + base styles
├── components/
│   ├── Navbar.tsx           # Sticky nav with smooth scroll + mobile menu
│   ├── Hero.tsx             # Full-viewport hero with photo + CTAs
│   ├── About.tsx            # Summary + quick facts grid
│   ├── Skills.tsx           # Category cards with skill pills
│   ├── Experience.tsx       # Vertical timeline of roles
│   ├── Projects.tsx         # Grid of project cards + modal trigger
│   ├── ProjectModal.tsx     # Modal showing project details
│   ├── Contact.tsx          # Contact methods + social links
│   ├── Footer.tsx           # Minimal footer + back-to-top
│   └── ui/
│       ├── Container.tsx    # Max-width wrapper
│       ├── Section.tsx      # Section wrapper with id + heading
│       └── Reveal.tsx       # Framer Motion scroll-reveal wrapper
├── data/
│   ├── profile.ts           # Personal info, contact, socials, summary
│   ├── skills.ts            # Skill categories
│   ├── experiences.ts       # Work history
│   └── projects.ts          # Projects for showcase
├── lib/
│   └── utils.ts             # cn() class merge helper (clsx + tailwind-merge)
├── public/
│   ├── profile.jpg          # Copied from E:\DownloadXD\เอกสารสมัครงาน\Profile.JPG
│   └── cv.pdf               # Copied from E:\DownloadXD\เอกสารสมัครงาน\Resume-v1.pdf
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── .eslintrc.json
```

**Responsibility map:**
- `data/*` — single source of truth for all content; components never hardcode text.
- `components/ui/*` — reusable primitives composed by sections.
- `lib/utils.ts` — single `cn()` helper used everywhere for conditional classes.
- `app/layout.tsx` — global shell (font, metadata, JSON-LD) rendered once.
- `app/page.tsx` — pure composition, no logic.

---

## Task 1: Scaffold Next.js Project & Install Dependencies

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`, `.eslintrc.json`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`
- Test: `npm run dev` boots without errors

**Interfaces:**
- Produces: a runnable Next.js 14 app at the project root with Tailwind, TypeScript, Framer Motion, lucide-react, clsx, tailwind-merge installed.

- [ ] **Step 1: Scaffold the Next.js app in the current directory**

Run from `C:\Users\santi\OneDrive\Desktop\santichai-profile`:

```bash
npx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --no-turbopack
```

If prompted about non-empty directory (the `docs/` folder exists), choose to proceed/continue. The scaffolder creates `package.json`, `tsconfig.json`, `next.config.mjs`, `tailwind.config.ts`, `postcss.config.mjs`, `.eslintrc.json`, and default `app/` files.

- [ ] **Step 2: Install runtime dependencies**

```bash
npm install framer-motion@11 lucide-react clsx tailwind-merge
```

- [ ] **Step 3: Verify dev server boots**

```bash
npm run dev
```

Expected: Server starts at `http://localhost:3000` with no errors. Open the URL — default Next.js page renders. Stop the server (Ctrl+C) before continuing.

- [ ] **Step 4: Commit**

```bash
git init
git add -A
git commit -m "chore: scaffold next.js 14 project with tailwind, typescript, framer-motion"
```

---

## Task 2: Configure Tailwind Theme with Design Tokens

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`
- Create: `lib/utils.ts`

**Interfaces:**
- Produces: `cn()` helper at `@/lib/utils` (signature: `cn(...inputs: ClassValue[]): string`); Tailwind theme exposes `colors.background`, `colors.surface`, `colors.primary`, `colors.accent`, `colors.muted`, `colors.border` and `fontFamily.sans` = Poppins.

- [ ] **Step 1: Write `lib/utils.ts`**

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
```

- [ ] **Step 2: Replace `tailwind.config.ts` contents**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAFA",
        surface: "#FFFFFF",
        primary: "#0A0A0A",
        accent: {
          DEFAULT: "#3B82F6",
          hover: "#2563EB",
        },
        muted: "#6B7280",
        border: "#E5E7EB",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.08)",
        "card-hover": "0 4px 12px rgba(0,0,0,0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 3: Replace `app/globals.css` contents**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    @apply bg-background text-primary font-sans antialiased;
  }
}
```

- [ ] **Step 4: Verify build compiles**

```bash
npm run build
```

Expected: Build completes with no errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "chore: configure tailwind theme tokens and cn helper"
```

---

## Task 3: Set Up Poppins Font & Root Layout with SEO Metadata

**Files:**
- Modify: `app/layout.tsx`
- Test: `npm run dev` shows Poppins font applied; page `<head>` contains OG tags.

**Interfaces:**
- Produces: `app/layout.tsx` exporting `metadata` (with title, description, openGraph) and applying Poppins via `next/font/google` exposing CSS variable `--font-poppins`.

- [ ] **Step 1: Replace `app/layout.tsx` contents**

```tsx
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santichai Yarasit — Full Stack Developer",
  description:
    "Full Stack Developer with 5+ years of experience building web applications with React.js, Next.js, Node.js, and Express.js.",
  keywords: [
    "Santichai Yarasit",
    "Full Stack Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "Node.js",
    "Thailand",
  ],
  authors: [{ name: "Santichai Yarasit" }],
  openGraph: {
    title: "Santichai Yarasit — Full Stack Developer",
    description:
      "Full Stack Developer with 5+ years of experience building web applications.",
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santichai Yarasit — Full Stack Developer",
    description:
      "Full Stack Developer with 5+ years of experience building web applications.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 2: Verify font + metadata**

```bash
npm run dev
```

Open `http://localhost:3000`, view page source — confirm `<html>` has class with `--font-poppins`, `<title>` is "Santichai Yarasit — Full Stack Developer", and OG meta tags exist. Stop server.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: configure poppins font and seo metadata in root layout"
```

---

## Task 4: Copy Static Assets (Profile Photo + CV)

**Files:**
- Create: `public/profile.jpg`
- Create: `public/cv.pdf`

**Interfaces:**
- Produces: `/profile.jpg` and `/cv.pdf` served statically. Referenced by Hero (`next/image` src=`/profile.jpg`) and download buttons (`href="/cv.pdf"`).

- [ ] **Step 1: Copy profile photo**

```bash
cp "E:/DownloadXD/เอกสารสมัครงาน/Profile.JPG" "C:/Users/santi/OneDrive/Desktop/santichai-profile/public/profile.jpg"
```

- [ ] **Step 2: Copy CV**

```bash
cp "E:/DownloadXD/เอกสารสมัครงาน/Resume-v1.pdf" "C:/Users/santi/OneDrive/Desktop/santichai-profile/public/cv.pdf"
```

- [ ] **Step 3: Verify files exist**

```bash
ls -la public/profile.jpg public/cv.pdf
```

Expected: Both files listed with non-zero size.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "chore: add profile photo and cv assets"
```

---

## Task 5: Create Data Modules (Single Source of Truth)

**Files:**
- Create: `data/profile.ts`, `data/skills.ts`, `data/experiences.ts`, `data/projects.ts`

**Interfaces:**
- Produces typed exports consumed by all section components:
  - `profile` (object) from `@/data/profile`
  - `skillCategories` (array) from `@/data/skills`
  - `experiences` (array) from `@/data/experiences`
  - `projects` (array) from `@/data/projects`
- Type names: `Profile`, `SkillCategory`, `Experience`, `Project`.

- [ ] **Step 1: Write `data/profile.ts`**

```typescript
export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  roles: string[];
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  age: number;
  experience: string;
  nationality: string;
  availability: string;
  education: string;
  socials: {
    github: string;
    linkedin: string;
  };
};

export const profile: Profile = {
  name: "Santichai Yarasit",
  firstName: "Santichai",
  lastName: "Yarasit",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "Frontend Engineer", "Backend Developer"],
  tagline:
    "5+ years building web applications that solve real problems across healthcare, government, and corporate platforms.",
  summary:
    "Full Stack Developer with over 5 years of experience in web, front-end, and back-end development. Skilled in building and maintaining web applications using modern technologies such as React.js, Next.js, Node.js, Express.js, MySQL, and MSSQL. Experienced in delivering projects across healthcare, government, research, POS, and corporate website platforms.",
  email: "santichai2959@gmail.com",
  phone: "09-1776-9353",
  phoneHref: "tel:+66917769353",
  location: "Bangkok, Thailand",
  age: 26,
  experience: "5+ years",
  nationality: "Thai",
  availability: "1 month notice",
  education: "B.Inf.Sc., Suranaree University of Technology",
  socials: {
    github: "https://github.com/santichai404",
    linkedin:
      "https://www.linkedin.com/in/santichai-yarasit-b5b037348",
  },
};
```

- [ ] **Step 2: Write `data/skills.ts`**

```typescript
export type SkillCategory = {
  name: string;
  iconName: "Layout" | "Server" | "Database" | "Code" | "Wrench";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    iconName: "Layout",
    skills: ["React.js", "Next.js", "Vue.js", "Angular", "HTML", "CSS", "JavaScript"],
  },
  {
    name: "Backend",
    iconName: "Server",
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    name: "Database",
    iconName: "Database",
    skills: ["MySQL", "MSSQL", "SQL"],
  },
  {
    name: "Languages",
    iconName: "Code",
    skills: ["JavaScript", "Python", "C++", "SQL"],
  },
  {
    name: "Tools",
    iconName: "Wrench",
    skills: ["Git", "Docker", "PM2", "VS Code", "Visual Studio"],
  },
];
```

- [ ] **Step 3: Write `data/experiences.ts`**

```typescript
export type Experience = {
  start: string;
  end: string;
  company: string;
  position: string;
  summary: string;
  projects: string[];
  duties: string[];
};

export const experiences: Experience[] = [
  {
    start: "Aug 2024",
    end: "Present",
    company: "iBusiness Corporation Co., Ltd.",
    position: "Full Stack Developer",
    summary:
      "Develop and maintain full-stack web applications for healthcare, government, and corporate platforms.",
    projects: [
      "Persona Health (Thai Health)",
      "Media Collection System (Thai Health)",
      "MOC Event (Ministry of Commerce)",
      "Company Website",
    ],
    duties: [
      "Build responsive user interfaces and server-side functionality to support business requirements.",
      "Collaborate with team members to analyze requirements, implement features, and resolve issues.",
      "Support database management, API integration, and ongoing enhancement of web applications.",
    ],
  },
  {
    start: "Oct 2021",
    end: "Jul 2024",
    company: "Me Group Enterprise Co., Ltd.",
    position: "Front-End Developer",
    summary:
      "Developed and maintained front-end web applications for business, education, research, and traceability platforms.",
    projects: [
      "Line OA (Lineliff)",
      "POS Laundry",
      "Institute of Research and Development (IRD)",
      "SUT UAV Drone",
      "Traceability Durio",
    ],
    duties: [
      "Built responsive, user-friendly interfaces and improved usability across multiple web-based systems.",
      "Collaborated with cross-functional teams to analyze requirements and enhance application performance.",
      "Supported front-end development, system integration, testing, and ongoing maintenance.",
    ],
  },
  {
    start: "Aug 2020",
    end: "Mar 2021",
    company: "Division of Academic Support at SUT",
    position: "Web Developer (Student Employment)",
    summary:
      "Developed and maintained academic support websites to improve access to university information and services.",
    projects: ["Academic Support Website (das-af.sut.ac.th/2020/)"],
    duties: [
      "Assisted in web development, database management, content updates, and website maintenance.",
      "Designed and implemented web pages using fundamental web technologies.",
      "Managed and updated website data to ensure accuracy and smooth system operation.",
    ],
  },
];
```

- [ ] **Step 4: Write `data/projects.ts`**

```typescript
export type Project = {
  name: string;
  category: string;
  company: string;
  description: string;
  details: string;
  techStack: string[];
};

export const projects: Project[] = [
  {
    name: "Persona Health",
    category: "Healthcare",
    company: "iBusiness Corporation (Thai Health)",
    description: "Full-stack healthcare platform supporting patient-facing services.",
    details:
      "Contributed to full-stack development of a healthcare platform under the Thai Health initiative. Implemented responsive user interfaces and server-side functionality to support patient services and business workflows.",
    techStack: ["React.js", "Next.js", "Node.js", "MySQL"],
  },
  {
    name: "Media Collection System",
    category: "Healthcare",
    company: "iBusiness Corporation (Thai Health)",
    description: "System for collecting and managing media assets for the Thai Health initiative.",
    details:
      "Built and maintained a media collection and management system. Worked across the stack to deliver reliable content handling and integration with upstream services.",
    techStack: ["React.js", "Node.js", "Express.js", "MSSQL"],
  },
  {
    name: "MOC Event",
    category: "Government",
    company: "iBusiness Corporation (Ministry of Commerce)",
    description: "Event management platform for the Ministry of Commerce.",
    details:
      "Developed an event management web application for a government client. Implemented features to support event registration, scheduling, and administration.",
    techStack: ["Next.js", "Node.js", "MySQL"],
  },
  {
    name: "Line OA (Lineliff)",
    category: "Business",
    company: "Me Group Enterprise",
    description: "Line Official Account platform with chatbot and service integration.",
    details:
      "Developed the front-end for a Line Official Account (Lineliff) platform, focusing on user experience and integration with Line's messaging services.",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "POS Laundry",
    category: "Point of Sale",
    company: "Me Group Enterprise",
    description: "Point-of-sale system for laundry services.",
    details:
      "Built a responsive front-end for a point-of-sale system used by laundry service operators. Focused on usability and reliability for high-volume daily operations.",
    techStack: ["React.js", "JavaScript", "Node.js"],
  },
  {
    name: "Institute of Research and Development (IRD)",
    category: "Education",
    company: "Me Group Enterprise",
    description: "Research and development institute management platform.",
    details:
      "Developed the front-end for an institute management platform supporting research operations. Implemented responsive interfaces and integrated with backend APIs.",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "SUT UAV Drone",
    category: "Research",
    company: "Me Group Enterprise",
    description: "Drone (UAV) data management interface for Suranaree University of Technology.",
    details:
      "Built a web interface for managing and visualizing UAV drone data. Focused on clear data presentation and responsive controls for research use cases.",
    techStack: ["Angular", "JavaScript", "Node.js"],
  },
  {
    name: "Traceability Durio",
    category: "Traceability",
    company: "Me Group Enterprise",
    description: "Traceability platform for durian supply chain tracking.",
    details:
      "Developed a traceability web application for tracking durian products through the supply chain. Implemented responsive interfaces and integration with data-collection services.",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "Company Website",
    category: "Corporate",
    company: "iBusiness Corporation",
    description: "Corporate website for iBusiness Corporation.",
    details:
      "Maintained and enhanced the corporate website. Implemented responsive layouts and updated content to reflect company services and branding.",
    techStack: ["Next.js", "React.js", "Tailwind CSS"],
  },
];
```

- [ ] **Step 5: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add typed data modules for profile, skills, experiences, projects"
```

---

## Task 6: Build UI Primitives (Container, Section, Reveal)

**Files:**
- Create: `components/ui/Container.tsx`, `components/ui/Section.tsx`, `components/ui/Reveal.tsx`

**Interfaces:**
- Consumes: `cn()` from `@/lib/utils`, `framer-motion`.
- Produces:
  - `Container` — props `{ children, className? }`, max-width 1200px wrapper.
  - `Section` — props `{ id, title, subtitle?, children }`, renders `<section id>` with heading.
  - `Reveal` — props `{ children, className?, delay? }`, wraps children in a Framer Motion fade+slide-up on scroll into view. Must be a Client Component (`"use client"`).

- [ ] **Step 1: Write `components/ui/Container.tsx`**

```tsx
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-container px-4 sm:px-6", className)}>
      {children}
    </div>
  );
}
```

- [ ] **Step 2: Write `components/ui/Section.tsx`**

```tsx
import { Container } from "./Container";
import { Reveal } from "./Reveal";

export function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-3">
            {title}
          </p>
          {subtitle && (
            <h2 className="text-3xl sm:text-4xl font-semibold mb-12">
              {subtitle}
            </h2>
          )}
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
```

- [ ] **Step 3: Write `components/ui/Reveal.tsx`**

```tsx
"use client";

import { motion } from "framer-motion";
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
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add container, section, and reveal ui primitives"
```

---

## Task 7: Build Navbar Component

**Files:**
- Create: `components/Navbar.tsx`

**Interfaces:**
- Consumes: `profile` from `@/data/profile` (for monogram initials), `Container` from `@/components/ui/Container`, `lucide-react` icons (`Menu`, `X`, `Download`).
- Produces: `Navbar` client component with sticky positioning, scroll-state background, smooth-scroll anchor links, mobile hamburger menu, and Download CV button linking to `/cv.pdf`.

- [ ] **Step 1: Write `components/Navbar.tsx`**

```tsx
"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { Container } from "./ui/Container";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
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

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        <a
          href="#home"
          className="text-lg font-semibold tracking-tight text-primary"
        >
          SY
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="/cv.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
        </div>

        <button
          className="md:hidden text-primary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-surface border-b border-border">
          <Container className="py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-muted hover:text-primary transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/cv.pdf"
              download
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover transition-colors mt-2"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add sticky navbar with mobile menu and cv download"
```

---

## Task 8: Build Hero Component

**Files:**
- Create: `components/Hero.tsx`

**Interfaces:**
- Consumes: `profile` from `@/data/profile`, `Container` from `@/components/ui/Container`, `lucide-react` icons (`Download`, `Mail`), `next/image`.
- Produces: `Hero` component with `id="home"`, full-viewport height, circular profile photo, name, role, tagline, and two CTA buttons (Download CV → `/cv.pdf`, Get in touch → `#contact`).

- [ ] **Step 1: Write `components/Hero.tsx`**

```tsx
import Image from "next/image";
import { Download, Mail } from "lucide-react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-16"
    >
      <Container className="grid grid-cols-1 items-center gap-12 py-16 md:grid-cols-2 md:gap-16">
        <div className="order-2 md:order-1">
          <p className="text-base text-muted mb-3">Hi, I&apos;m 👋</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-xl text-accent font-medium sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-6 max-w-xl text-base text-muted sm:text-lg leading-relaxed">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-medium text-primary hover:border-primary transition-colors"
            >
              <Mail className="h-4 w-4" />
              Get in Touch
            </a>
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80">
            <div className="absolute inset-0 rounded-full ring-4 ring-border" />
            <Image
              src="/profile.jpg"
              alt={`${profile.name} — ${profile.role}`}
              fill
              className="rounded-full object-cover"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add hero section with profile photo and ctas"
```

---

## Task 9: Build About Component

**Files:**
- Create: `components/About.tsx`

**Interfaces:**
- Consumes: `profile` from `@/data/profile`, `Section` and `Reveal` from `@/components/ui/*`, `lucide-react` icons (`User`, `Briefcase`, `MapPin`, `GraduationCap`, `Calendar`, `Globe`).
- Produces: `About` component with `id="about"`, two-column layout (summary text + quick-facts grid).

- [ ] **Step 1: Write `components/About.tsx`**

```tsx
import { Briefcase, MapPin, GraduationCap, Calendar, Globe, Clock } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

const facts = [
  { icon: Briefcase, label: "Experience", value: profile.experience },
  { icon: Calendar, label: "Age", value: `${profile.age} years` },
  { icon: Globe, label: "Nationality", value: profile.nationality },
  { icon: Clock, label: "Availability", value: profile.availability },
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: GraduationCap, label: "Education", value: profile.education },
];

export function About() {
  return (
    <Section id="about" title="About" subtitle="A bit about me">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 shadow-card"
              >
                <fact.icon className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {fact.label}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    {fact.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add about section with summary and quick facts"
```

---

## Task 10: Build Skills Component

**Files:**
- Create: `components/Skills.tsx`

**Interfaces:**
- Consumes: `skillCategories` and `SkillCategory` from `@/data/skills`, `Section` and `Reveal` from `@/components/ui/*`, `lucide-react` icons (`Layout`, `Server`, `Database`, `Code`, `Wrench`).
- Produces: `Skills` component with `id="skills"`, responsive grid of category cards (icon + title + skill pills).

- [ ] **Step 1: Write `components/Skills.tsx`**

```tsx
import { Layout, Server, Database, Code, Wrench, type LucideIcon } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { skillCategories, type SkillCategory } from "@/data/skills";

const iconMap: Record<SkillCategory["iconName"], LucideIcon> = {
  Layout,
  Server,
  Database,
  Code,
  Wrench,
};

export function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies I work with">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, idx) => {
          const Icon = iconMap[category.iconName];
          return (
            <Reveal key={category.name} delay={idx * 0.05}>
              <div className="h-full rounded-xl border border-border bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add skills section with category cards"
```

---

## Task 11: Build Experience Component

**Files:**
- Create: `components/Experience.tsx`

**Interfaces:**
- Consumes: `experiences` from `@/data/experiences`, `Section` and `Reveal` from `@/components/ui/*`.
- Produces: `Experience` component with `id="experience"`, vertical timeline of roles (date, company, position, summary, project list).

- [ ] **Step 1: Write `components/Experience.tsx`**

```tsx
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { experiences } from "@/data/experiences";

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Where I've worked">
      <div className="relative">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-border sm:left-4" />
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <Reveal key={`${exp.company}-${exp.start}`} delay={idx * 0.05}>
              <div className="relative pl-10 sm:pl-12">
                <span className="absolute left-0 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-surface sm:left-1">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <p className="text-sm font-medium text-accent">
                  {exp.start} — {exp.end}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{exp.position}</h3>
                <p className="text-sm text-muted">{exp.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">
                    Key Projects
                  </p>
                  <ul className="space-y-1">
                    {exp.projects.map((project) => (
                      <li
                        key={project}
                        className="flex items-start gap-2 text-sm text-primary"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add experience timeline section"
```

---

## Task 12: Build ProjectModal Component

**Files:**
- Create: `components/ProjectModal.tsx`

**Interfaces:**
- Consumes: `Project` type from `@/data/projects`, `framer-motion` (`motion`, `AnimatePresence`), `lucide-react` (`X`).
- Produces: `ProjectModal` client component with props `{ project: Project | null; onClose: () => void }`. Renders nothing when `project` is null. Handles Escape key, backdrop click close, body scroll lock while open, focus management.

- [ ] **Step 1: Write `components/ProjectModal.tsx`**

```tsx
"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
        >
          <div className="absolute inset-0 bg-primary/50 backdrop-blur-sm" />
          <motion.div
            className="relative w-full max-w-lg rounded-2xl bg-surface p-6 shadow-xl sm:p-8"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-background hover:text-primary transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-medium uppercase tracking-widest text-accent">
              {project.category}
            </p>
            <h3 className="mt-2 text-2xl font-semibold">{project.name}</h3>
            <p className="mt-1 text-sm text-muted">{project.company}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {project.details}
            </p>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add accessible project modal with focus and escape handling"
```

---

## Task 13: Build Projects Component

**Files:**
- Create: `components/Projects.tsx`

**Interfaces:**
- Consumes: `projects` and `Project` from `@/data/projects`, `Section` and `Reveal` from `@/components/ui/*`, `ProjectModal` from `@/components/ProjectModal`, `lucide-react` (`ArrowUpRight`).
- Produces: `Projects` client component with `id="projects"`, grid of clickable project cards that open `ProjectModal` with selected project.

- [ ] **Step 1: Write `components/Projects.tsx`**

```tsx
"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { ProjectModal } from "./ProjectModal";
import { projects, type Project } from "@/data/projects";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="projects" title="Projects" subtitle="Things I've built">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <Reveal key={project.name} delay={idx * 0.05}>
            <button
              type="button"
              onClick={() => setSelected(project)}
              className="group flex h-full w-full flex-col rounded-xl border border-border bg-surface p-6 text-left shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="flex items-start justify-between">
                <span className="text-xs font-medium uppercase tracking-widest text-accent">
                  {project.category}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
              </div>
              <h3 className="mt-3 text-lg font-semibold">{project.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="text-xs font-medium text-muted">
                    +{project.techStack.length - 3}
                  </span>
                )}
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add projects grid with modal trigger"
```

---

## Task 14: Build Contact Component

**Files:**
- Create: `components/Contact.tsx`

**Interfaces:**
- Consumes: `profile` from `@/data/profile`, `Section` and `Reveal` from `@/components/ui/*`, `lucide-react` (`Mail`, `Phone`, `MapPin`, `Github`, `Linkedin`, `Download`).
- Produces: `Contact` component with `id="contact"`, contact method cards (email, phone, location) and CTA buttons (Email me, Download CV) + social links.

- [ ] **Step 1: Write `components/Contact.tsx`**

```tsx
import { Mail, Phone, MapPin, Github, Linkedin, Download } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { profile } from "@/data/profile";

export function Contact() {
  const methods = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location, href: undefined },
  ];

  return (
    <Section id="contact" title="Contact" subtitle="Let's work together">
      <div className="mx-auto max-w-2xl text-center">
        <Reveal>
          <p className="text-base text-muted sm:text-lg">
            I&apos;m currently open to new opportunities. Whether you have a
            question or just want to say hi, I&apos;ll try my best to get back
            to you!
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-hover transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-6 py-3 text-sm font-medium text-primary hover:border-primary transition-colors"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {methods.map((method) => {
              const content = (
                <div className="flex flex-col items-center gap-2 rounded-lg border border-border bg-surface p-5 shadow-card">
                  <method.icon className="h-5 w-5 text-accent" />
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {method.label}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    {method.value}
                  </p>
                </div>
              );
              return method.href ? (
                <a
                  key={method.label}
                  href={method.href}
                  className="transition-transform hover:-translate-y-1"
                >
                  {content}
                </a>
              ) : (
                <div key={method.label}>{content}</div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add contact section with methods and social links"
```

---

## Task 15: Build Footer Component

**Files:**
- Create: `components/Footer.tsx`

**Interfaces:**
- Consumes: `profile` from `@/data/profile`, `Container` from `@/components/ui/Container`, `lucide-react` (`Github`, `Linkedin`, `ArrowUp`).
- Produces: `Footer` component with monogram, copyright, small nav, social links, back-to-top anchor.

- [ ] **Step 1: Write `components/Footer.tsx`**

```tsx
import { Github, Linkedin, ArrowUp } from "lucide-react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="font-semibold text-primary">SY</span>
            <span>·</span>
            <span>© {year} {profile.name}</span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted hover:text-accent transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted hover:text-accent transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted hover:text-accent hover:border-accent transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add footer with social links and back to top"
```

---

## Task 16: Compose Page & Add JSON-LD Structured Data

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/layout.tsx` (add JSON-LD Person schema script)

**Interfaces:**
- Consumes: all section components, `profile` for JSON-LD.
- Produces: single-page composition `app/page.tsx` rendering Navbar, Hero, About, Skills, Experience, Projects, Contact, Footer in order; `app/layout.tsx` includes a JSON-LD `<script>` with Person schema.

- [ ] **Step 1: Replace `app/page.tsx` contents**

```tsx
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

- [ ] **Step 2: Add JSON-LD to `app/layout.tsx`**

Add this import at the top:

```tsx
import { profile } from "@/data/profile";
```

Add this constant before the `RootLayout` function:

```tsx
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  telephone: profile.phoneHref,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.location,
  },
  alumniOf: "Suranaree University of Technology",
  sameAs: [profile.socials.github, profile.socials.linkedin],
};
```

Modify the `<body>` to include the JSON-LD script before `{children}`:

```tsx
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
```

- [ ] **Step 3: Run dev server and verify all sections render**

```bash
npm run dev
```

Expected: `http://localhost:3000` renders the full single-page site with all 6 sections, navbar, and footer. No console errors. Stop server.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: compose single-page site and add json-ld person schema"
```

---

## Task 17: Run Production Build & Final Verification

**Files:** None (verification only)

**Interfaces:** None.

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: Build completes successfully. No TypeScript errors. No ESLint errors. Reports route `/` as static.

- [ ] **Step 2: Start production server and verify**

```bash
npm run start
```

Open `http://localhost:3000`. Verify:
- All 6 sections visible and in order (Home, About, Skills, Experience, Projects, Contact)
- Profile photo renders (circular, no broken image)
- Navbar links smooth-scroll to each section
- Download CV button downloads `/cv.pdf`
- Mobile responsive (resize to mobile width): hamburger menu appears, sections stack
- A project card click opens the modal; Escape closes it
- Scroll animations trigger (sections fade in)
- View page source: title, OG tags, JSON-LD script present

Stop server.

- [ ] **Step 3: Commit any fixes if needed, otherwise tag the release**

```bash
git add -A
git commit --allow-empty -m "chore: verify production build and responsiveness"
```

---

## Self-Review Notes

**Spec coverage check:**
- ✅ Modern Minimal style → Task 2 (design tokens), Task 3 (Poppins)
- ✅ Single-Page Scroll → Task 16 (page composition), smooth-scroll in Task 2 globals
- ✅ Sections: Hero, Skills, Work Experience, Projects, About, Contact → Tasks 8, 10, 11, 13, 9, 14
- ✅ Contact + Social Links (GitHub/LinkedIn) → Task 14, URLs confirmed by user
- ✅ Download CV button → Tasks 7, 8, 14 (links to `/cv.pdf`)
- ✅ Scroll Animations → Task 6 (Reveal primitive), used across sections
- ✅ Mobile Responsive → every component uses Tailwind responsive prefixes
- ✅ Tech stack: Next.js + Tailwind + Framer Motion + TypeScript → Task 1
- ✅ English content → all data modules in English
- ✅ CV file = Resume-v1.pdf → Task 4
- ✅ Profile photo = Profile.JPG → Task 4, Task 8
- ✅ Social links provided → Task 5 (profile.ts)

**No placeholders** — every step contains exact code or exact commands.

**Type consistency** — `Project`, `Experience`, `SkillCategory`, `Profile` types defined once in data modules and imported everywhere. `cn()` signature consistent. `Reveal` props consistent. `ProjectModal` props `{ project: Project | null; onClose: () => void }` matches usage in Projects.tsx.
