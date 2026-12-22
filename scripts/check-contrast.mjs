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
  ["ink", "glass", 4.5, "body text on glass cards"],
  ["ink", "panel", 4.5, "body text on the Work panel"],
  ["muted", "ground", 4.5, "secondary prose on the page"],
  ["muted", "glass", 4.5, "secondary prose on glass cards"],
  ["muted", "panel", 4.5, "secondary prose on the Work panel"],
  ["ink", "glass-lit", 4.5, "body text on glass over the sky"],
  ["muted", "glass-lit", 4.5, "labels on glass over the sky"],
  ["signal", "ground", 4.5, "accent text on the page"],
  ["signal", "glass", 4.5, "accent text on glass cards"],
  ["on-signal", "signal", 4.5, "primary button label on its fill"],
  ["on-sky", "sky", 4.5, "hero text on the sky"],
];

let failed = 0;
for (const [selector, pattern] of [[":root", ":root"]]) {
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
