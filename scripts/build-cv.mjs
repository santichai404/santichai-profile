// Builds both CVs from the same data as the site, so they cannot drift:
// public/cv.pdf (the site's design) and public/cv-print.pdf (black on white).
//
//   node scripts/build-cv.mjs
//
// Needs Node 22.18+ (it imports the .ts data files) and two packages the site
// itself does not use: npm i --no-save playwright @fontsource/inter
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { profile } from "../data/profile.ts";
import { experiences } from "../data/experiences.ts";
import { skillCategories } from "../data/skills.ts";
import { techMarks } from "../components/icons/techMarks.ts";

const { chromium } = createRequire(import.meta.url)("playwright");
const root = new URL("../", import.meta.url);

// Only the CV shows these.
const education = [
  {
    title: "Bachelor of Information Science",
    place: "Suranaree University of Technology, Nakhon Ratchasima",
    years: "2018 – 2022",
  },
  {
    title: "High School Diploma",
    place: "Saint Louis School Chachoengsao",
    years: "2015 – 2018",
  },
];
const spoken = ["Thai", "English"];

const asset = (path, type) =>
  `data:${type};base64,${readFileSync(new URL(path, root)).toString("base64")}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const bare = (url) => url.replace(/^https:\/\/(www\.)?/, "");
const list = (items) => items.map((i) => `<li>${esc(i)}</li>`).join("");
const icon = (name) =>
  techMarks[name]
    ? `<svg viewBox="0 0 24 24" fill="${techMarks[name].color}"><path d="${techMarks[name].path}"/></svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="#fffdfd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 7-5 5 5 5M16 7l5 5-5 5"/></svg>`;

// JavaScript and SQL sit in two categories on the site; list each skill once here.
const seen = new Set();
const skills = skillCategories.map((c) => ({
  name: c.name === "Languages" ? "Other languages" : c.name,
  skills: c.skills.filter((s) => !seen.has(s) && seen.add(s)),
}));

// Static TrueType files on purpose: Chromium writes variable and OpenType/CFF
// fonts into a PDF as Type 3, which some viewers and CV parsers handle badly.
const fonts = [400, 500, 600, 700]
  .map((w) => {
    const file = `node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`;
    return `@font-face { font-family: Inter; font-weight: ${w}; src: url(${asset(file, "font/woff2")}) }`;
  })
  .join("\n");

const contacts = [
  ["Email", profile.email, `mailto:${profile.email}`],
  ["GitHub", bare(profile.socials.github), profile.socials.github],
  ["Phone", profile.phone, profile.phoneHref],
  ["LinkedIn", bare(profile.socials.linkedin), profile.socials.linkedin],
];

// Overrides for the black-and-white CV: no artwork, no fills, no colour.
const printCss = `
.page { background: #fff; color: #000 }
.bg { display: none }
.photo { top: 42px; height: 272px }
.glass { background: none; border-color: #8a8a8a }
.contact dt, .muted, .stack h3, .job ul { color: #3d3d3d }
.stack svg { filter: brightness(0) }
.jobs::before { background: #b5b5b5 }
.job::before { background: #000; box-shadow: 0 0 0 4px #fff }
.job .pos { color: #000; font-weight: 600 }
main { right: 30px }
.work { background: none; border: 1px solid #8a8a8a; border-radius: 16px; padding-inline: 20px }
`;

const render = (extraCss) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${esc(profile.name)} – ${esc(profile.role)} – CV</title><style>
${fonts}
@page { size: A4; margin: 0 }
* { box-sizing: border-box; margin: 0; padding: 0 }
.page { width: 794px; height: 1122px; position: relative; overflow: hidden; background: #0b0b0b;
  color: #fffdfd; font: 11.5px/1.5 Inter, sans-serif; -webkit-print-color-adjust: exact }
a { color: inherit; text-decoration: none }
ul { list-style: none }
.bg { position: absolute; left: 0; top: 0; width: 794px }
.photo { position: absolute; left: 48px; top: 0; width: 172px; height: 314px; object-fit: cover; object-position: 50% 0; filter: grayscale(1) }
header { position: absolute; left: 248px; right: 30px; top: 42px }
.sky { height: 176px; color: #0b0b0b }
h1 { font-size: 50px; line-height: 1.05; letter-spacing: -.04em; margin-left: -2px }
.role { font-size: 16px; font-weight: 600; margin-top: 6px }
.tag { font-size: 12.5px; font-weight: 500; margin-top: 8px; max-width: 460px }
.glass { border: 1px solid #6b6b6b; border-radius: 16px; background: #141414 }
.contact { padding: 14px 16px; display: grid; grid-template-columns: auto 1fr auto auto; gap: 5px 12px; white-space: nowrap; font-size: 10.8px }
.contact dt, .muted { color: #b8b6b6 }
main { position: absolute; left: 40px; right: 0; top: 334px; bottom: 28px; display: grid; grid-template-rows: 100%; grid-template-columns: 252px 1fr; gap: 12px }
.left { display: flex; flex-direction: column; gap: 12px }
.left .glass { padding: 13px 18px }
.left .grow { flex: 1 }
h2 { font-size: 15px; line-height: 1.2 }
.stack h3 { font-size: 11px; font-weight: 400; color: #b8b6b6; margin: 10px 0 5px }
.stack ul { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 10px }
.stack li { display: flex; align-items: center; gap: 8px }
.stack svg { width: 15px; height: 15px; flex: none }
.dots { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 10px; margin-top: 8px }
.edu { margin-top: 9px }
.edu b { font-weight: 600 }
.work { background: #000; border-radius: 16px 0 0 16px; padding: 16px 30px 14px 24px; font-size: 11px; line-height: 1.43; display: flex; flex-direction: column }
.work h2 { font-size: 21px; letter-spacing: -.02em }
.jobs { flex: 1; margin-top: 9px; padding-left: 22px; position: relative; display: flex; flex-direction: column; justify-content: space-between }
.jobs::before { content: ""; position: absolute; left: 4px; top: 8px; bottom: 4px; width: 2px; background: #ffd147 }
.job { position: relative }
.job::before { content: ""; position: absolute; left: -22px; top: 5px; width: 10px; height: 10px; border-radius: 50%; background: #ffd147; box-shadow: 0 0 0 4px #000 }
.job h3 { font-size: 14px; line-height: 1.35 }
.job .pos { color: #ffd147; font-weight: 500 }
.job .sum { font-weight: 500; margin-top: 5px }
.job ul { margin-top: 5px; color: #b8b6b6; list-style: disc; padding-left: 14px }
.job li { margin-top: 2px }
.job .proj { margin-top: 5px }
${extraCss}</style></head><body><div class="page">
<img class="bg" src="${asset("public/dunes/sky.webp", "image/webp")}" alt="">
<img class="photo" src="${asset("public/profile.jpg", "image/jpeg")}" alt="">
<header>
  <div class="sky"><h1>${esc(profile.name)}</h1><p class="role">${esc(profile.role)}</p><p class="tag">${esc(profile.tagline)}</p></div>
  <dl class="glass contact">${contacts
    .map(([k, v, href]) => `<dt>${k}</dt><dd><a href="${href}">${esc(v)}</a></dd>`)
    .join("")}</dl>
  <p class="muted" style="margin-top:12px">${esc(profile.location)}. Available with ${esc(profile.availability)}.</p>
</header>
<main>
  <div class="left">
    <section class="glass stack grow"><h2>Skills</h2>${skills
      .map((c) => `<h3>${esc(c.name)}</h3><ul>${c.skills.map((s) => `<li>${icon(s)}${esc(s)}</li>`).join("")}</ul>`)
      .join("")}</section>
    <section class="glass"><h2>Education</h2>${education
      .map((e) => `<div class="edu"><b>${esc(e.title)}</b><p class="muted">${esc(e.place)}<br>${e.years}</p></div>`)
      .join("")}</section>
    <section class="glass"><h2>Languages</h2><ul class="dots">${list(spoken)}</ul></section>
  </div>
  <section class="work"><h2>Work experience</h2><div class="jobs">${experiences
    .map(
      (j) => `<article class="job"><p class="muted">${j.start} – ${j.end}</p><h3>${esc(j.company)}</h3><p class="pos">${esc(j.position)}</p>
      <p class="sum">${esc(j.summary)}</p><ul>${list(j.duties)}</ul><p class="proj"><b>Projects:</b> ${esc(j.projects.join(", "))}</p></article>`
    )
    .join("")}</div></section>
</main></div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
try {
  for (const [file, css] of [
    ["cv.pdf", ""],
    ["cv-print.pdf", printCss],
  ]) {
    await page.setContent(render(css), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    // One page only: refuse to write a CV whose text has been pushed off it.
    const spill = await page.evaluate(() =>
      [...document.querySelectorAll(".contact, .left, .work, .jobs, .sky")]
        .filter((e) => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1)
        .map((e) => e.className)
    );
    if (spill.length) {
      throw new Error(`${file}: content does not fit on the page (${spill.join(", ")})`);
    }
    await page.pdf({
      path: fileURLToPath(new URL(`public/${file}`, root)),
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    });
    console.log(`Wrote public/${file}`);
  }
} finally {
  await browser.close();
}
