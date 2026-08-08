# Design Spec: Santichai Yarasit — Personal Profile Website

**Date:** 2026-08-08
**Owner:** Santichai Yarasit
**Status:** Approved (pending implementation)

---

## 1. Overview

### Purpose
A personal profile website for **Santichai Yarasit**, a Full Stack / Frontend Developer with 5 years of experience. The primary goal is **job hunting / recruitment** — to impress recruiters within the first 7 seconds and encourage them to reach out or download the CV.

### Target Audience
- Recruiters and hiring managers at tech companies (Thai and international)
- Engineering managers evaluating technical background
- Professional contacts exploring collaboration

### Success Criteria
- A recruiter landing on the page can, within one viewport, understand who Santichai is, what he does, and how to contact him.
- The page loads fast (LCP < 2.5s) and is fully responsive on mobile.
- CV download is one click away from the hero section.
- The design feels modern, clean, and professional — on par with top-tier developer portfolios.

---

## 2. Design Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Purpose | Job hunting / recruitment | Drives all content priority decisions |
| Style | Modern Minimal (clean, contemporary) | Appeals to modern tech recruiters; lets content shine |
| Tech Stack | Next.js 14 + Tailwind CSS | SEO, performance, SSR; aligns with Santichai's skills |
| Language | English only | International standard; broadest recruiter reach |
| Structure | Single-Page Scroll | Best for recruiter attention span; modern minimal aesthetic |
| Typography | Poppins | User preference; modern, crisp, professional |
| Animations | Framer Motion (scroll-triggered) | Smooth, professional motion without heavy custom code |
| TypeScript | Yes | Type safety; professional codebase standard |

---

## 3. Visual Design

### 3.1 Color Palette (Light Theme)

| Role | Hex | Usage |
|------|-----|-------|
| Background | `#FAFAFA` | Page background (off-white, easier on eyes than pure white) |
| Surface | `#FFFFFF` | Cards, navbar, modals |
| Primary (text) | `#0A0A0A` | Headings, primary body text (near-black, softer than pure black) |
| Accent | `#3B82F6` | CTAs, links, active states, highlights |
| Accent Hover | `#2563EB` | Hover state for accent elements |
| Muted | `#6B7280` | Secondary text, meta info, captions |
| Border | `#E5E7EB` | Dividers, card borders |
| Success | `#10B981` | (Reserved) availability badge |

### 3.2 Typography

- **Font Family:** Poppins (Google Fonts), weights 300/400/500/600/700
- **Scale (desktop):**
  - Hero name: `4rem` (64px), weight 700
  - Hero subtitle: `1.5rem` (24px), weight 400, muted
  - Section headings: `2.25rem` (36px), weight 600
  - Subsection/card titles: `1.25rem` (20px), weight 600
  - Body: `1rem` (16px), weight 400, line-height 1.6
  - Small/meta: `0.875rem` (14px), weight 400
- **Fallback:** `Poppins, system-ui, -apple-system, sans-serif`

### 3.3 Spacing & Layout

- **Container max-width:** 1200px, centered, 24px horizontal padding (mobile: 16px)
- **Section vertical padding:** 96px desktop / 64px mobile
- **Border radius:** 8px (cards), 6px (buttons), 50% (profile photo)
- **Shadows:** Subtle — `0 1px 3px rgba(0,0,0,0.08)` for cards; `0 4px 12px rgba(0,0,0,0.10)` on hover
- **Whitespace:** Generous — content never feels cramped

---

## 4. Page Structure

Single-page application with 6 main sections, a sticky navbar, and a footer.

### 4.1 Navbar (sticky)
- Fixed top, transparent on hero, becomes white with blur (`backdrop-blur`) on scroll
- Left: Logo monogram "SY" (Santichai Yarasit)
- Center/Right: Nav links — Home, About, Skills, Experience, Projects, Contact
- Far right: "Download CV" button (accent blue)
- Mobile: Hamburger menu revealing nav links
- Smooth scroll to section on click; active section highlighted

### 4.2 Hero Section (full viewport)
- Full viewport height (`100vh`), centered content
- Layout (desktop): Two columns — left: profile photo (circular, 280px diameter, subtle ring border); right: text content
- Layout (mobile): Stacked — photo on top, text below
- Content:
  - Greeting: "Hi, I'm" (small, muted)
  - Name: "Santichai Yarasit" (huge, bold) with waving hand emoji 👋
  - Role: "Full Stack Developer" (medium, accent color or with animated typewriter cycling roles)
  - Tagline: "5+ years building web applications that solve real problems"
  - CTA buttons: "Download CV" (primary, accent), "Get in Touch" (outline, scrolls to contact)
- Background: Subtle gradient or geometric pattern (very faint)

### 4.3 About Section
- Two-column layout: left = summary paragraph; right = quick facts grid
- Summary (from resume): Full Stack Developer with 5+ years of experience in web, front-end, and back-end development. Skilled in React.js, Next.js, Node.js, Express.js, MySQL, MSSQL. Delivered projects across healthcare, government, research, POS, and corporate platforms.
- Quick facts (icon + label + value):
  - Age: 26
  - Experience: 5+ years
  - Nationality: Thai
  - Availability: 1 month notice
  - Location: Bangkok, Thailand
  - Education: B.Inf.Sc., Suranaree University of Technology

### 4.4 Skills Section
- Grid of 4 category cards (responsive: 4 cols desktop / 2 cols tablet / 1 col mobile)
- Card structure: icon + category title + list of skills (as small pill tags)

| Category | Skills |
|----------|--------|
| Frontend | React.js, Next.js, Vue.js, Angular, HTML, CSS, JavaScript |
| Backend | Node.js, Express.js, REST API |
| Database | MySQL, MSSQL, SQL |
| Languages | JavaScript, Python, C++, SQL |
| Tools | Git, Docker, PM2, VS Code, Visual Studio |

*(Note: 5 categories — grid will be 3+2 or reflow as needed; prefer grouping "Languages" + "Tools" into one row)*

### 4.5 Experience Section (Timeline)
- Vertical timeline with central or left-aligned line, dot markers for each role
- Each entry shows: date range, company, position, project list, key duties (abbreviated)
- Reverse-chronological order (most recent first)

**Entries (from resume):**

1. **Aug 2024 – Present** | iBusiness Corporation Co., Ltd. | Full Stack Developer
   - Persona Health (Thai Health), Media Collection System (Thai Health), MOC Event (Ministry of Commerce), Company Website
   - Full-stack development for healthcare, government, corporate platforms

2. **Oct 2021 – Jul 2024** | Me Group Enterprise Co., Ltd. | Front-End Developer
   - Line OA (Lineliff), POS Laundry, IRD, SUT UAV Drone, Traceability Durio
   - Front-end development for business, education, research, traceability platforms

3. **Aug 2020 – Mar 2021** | Division of Academic Support at SUT | Web Developer (Student Employment)
   - Academic support website (das-af.sut.ac.th/2020/)
   - Web development, database management, content updates

### 4.6 Projects Section
- Grid of project cards (responsive: 3 cols desktop / 2 cols tablet / 1 col mobile)
- Each card: project name, short description, tech stack tags, "View details" affordance
- Click opens a **modal** with fuller description, role, tech stack, and (placeholder for) screenshots/links
- Hover effect: card lifts slightly with shadow

**Projects to feature (derived from work experience):**
- Persona Health
- Media Collection System
- MOC Event
- Line OA (Lineliff)
- POS Laundry
- Institute of Research and Development (IRD)
- SUT UAV Drone
- Traceability Durio
- Company Website (iBusiness)

### 4.7 Contact Section
- Heading: "Let's work together" or "Get in touch"
- Contact methods displayed prominently:
  - Phone: 09-1776-9353
  - Email: santichai2959@gmail.com
  - Location: Bangkok, Thailand
- CTA buttons: "Email Me" (mailto link), "Download CV"
- Social links (if provided — currently only phone/email known): LinkedIn, GitHub (placeholders; user to supply URLs)

### 4.8 Footer
- Minimal: monogram, copyright line "© 2026 Santichai Yarasit", small nav repeat, "Back to top" link

---

## 5. Technical Architecture

### 5.1 Tech Stack

| Layer | Choice | Version |
|-------|--------|---------|
| Framework | Next.js (App Router) | 14.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 3.x |
| Animation | Framer Motion | 11.x |
| Icons | lucide-react, react-icons | latest |
| Fonts | next/font (Google Fonts: Poppins) | bundled |

### 5.2 Project Structure

```
santichai-profile/
├── app/
│   ├── layout.tsx          # Root layout: fonts, metadata, SEO
│   ├── page.tsx            # Main single-page composition
│   └── globals.css         # Tailwind directives + global styles
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── ProjectModal.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── ui/                 # Reusable primitives (Section, Container, Tag, etc.)
├── data/
│   ├── profile.ts          # Personal info, contact, summary
│   ├── skills.ts           # Skill categories + items
│   ├── experiences.ts      # Work history entries
│   └── projects.ts         # Project showcase entries
├── public/
│   ├── profile.jpg         # Profile photo (copied from user's image)
│   ├── cv.pdf              # CV file for download
│   └── projects/           # Project images (if any)
├── lib/
│   └── utils.ts            # cn() class merge helper, etc.
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
└── .eslintrc.json
```

### 5.3 Design Principles
- **Content/Code Separation** — All textual data lives in `data/*.ts` as typed exports. Editing content does not require touching component code.
- **Component-Driven** — Each section is a self-contained component receiving props from data files.
- **TypeScript Everywhere** — Every component, data file, and utility is typed.
- **Accessibility** — Semantic HTML, keyboard navigation, focus states, sufficient color contrast (WCAG AA).
- **SEO** — Full metadata, Open Graph tags, JSON-LD Person schema, semantic headings.
- **Performance** — `next/image` for the profile photo, lazy below-the-fold content, minimal client JS.

---

## 6. Features

### 6.1 Must-Have (MVP)
- [x] Single-page responsive layout (mobile-first)
- [x] Sticky navbar with smooth-scroll nav
- [x] Hero with profile photo + CTAs
- [x] About, Skills, Experience, Projects, Contact sections
- [x] Project modal with details
- [x] Download CV button (links to `/cv.pdf`)
- [x] Contact links (tel:, mailto:)
- [x] Scroll-triggered animations (fade/slide in)
- [x] SEO metadata + Open Graph
- [x] Dark-mode-friendly palette (light theme primary)

### 6.2 Nice-to-Have (Stretch)
- Dark mode toggle
- Animated typewriter role cycler in hero
- Project filter by tech stack
- Blog section (out of scope for v1)

---

## 7. Data Model (TypeScript)

```typescript
// data/profile.ts
export const profile = {
  name: "Santichai Yarasit",
  firstName: "Santichai",
  lastName: "Yarasit",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "Frontend Engineer", "Backend Developer"],
  tagline: "5+ years building web applications that solve real problems",
  summary: "...",
  email: "santichai2959@gmail.com",
  phone: "09-1776-9353",
  location: "Bangkok, Thailand",
  age: 26,
  experience: "5+ years",
  nationality: "Thai",
  availability: "1 month notice",
  education: "B.Inf.Sc., Suranaree University of Technology",
  socials: {
    github: "https://github.com/santichai404",
    linkedin: "https://www.linkedin.com/in/santichai-yarasit-b5b037348",
  },
};

// data/skills.ts
export const skillCategories = [
  { name: "Frontend", icon: "Layout", skills: ["React.js", "Next.js", "Vue.js", "Angular", "HTML", "CSS", "JavaScript"] },
  { name: "Backend", icon: "Server", skills: ["Node.js", "Express.js", "REST API"] },
  { name: "Database", icon: "Database", skills: ["MySQL", "MSSQL", "SQL"] },
  { name: "Languages", icon: "Code", skills: ["JavaScript", "Python", "C++", "SQL"] },
  { name: "Tools", icon: "Wrench", skills: ["Git", "Docker", "PM2", "VS Code", "Visual Studio"] },
];

// data/experiences.ts
export const experiences = [
  { start: "Aug 2024", end: "Present", company: "iBusiness Corporation Co., Ltd.", position: "Full Stack Developer", projects: [...], duties: [...] },
  { start: "Oct 2021", end: "Jul 2024", company: "Me Group Enterprise Co., Ltd.", position: "Front-End Developer", projects: [...], duties: [...] },
  { start: "Aug 2020", end: "Mar 2021", company: "Division of Academic Support at SUT", position: "Web Developer (Student Employment)", projects: [...], duties: [...] },
];

// data/projects.ts
export const projects = [
  { name: "Persona Health", category: "Healthcare", description: "...", techStack: [...], details: "...", company: "iBusiness Corporation" },
  // ... 8 more
];
```

---

## 8. Out of Scope (v1)

- Multi-language (TH/EN toggle)
- Blog / CMS
- Contact form with backend (use mailto: link instead)
- Analytics integration
- Deployment to Vercel/domain setup (can be a follow-up task)

---

## 9. Resolved Items (User-Confirmed)

1. **Social links:** ✅ Provided
   - GitHub: https://github.com/santichai404
   - LinkedIn: https://www.linkedin.com/in/santichai-yarasit-b5b037348
2. **CV file:** ✅ Use `Resume-v1.pdf` as the downloadable CV.
3. **Profile photo:** ✅ Use the provided `Profile.JPG`.
4. **Project details & images:** The resume lists project names but not detailed descriptions/screenshots. v1 will use concise descriptions derived from the role context; user can supply richer content later.
