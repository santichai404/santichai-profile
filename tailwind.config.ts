import type { Config } from "tailwindcss";

/** Reads a CSS custom property while keeping Tailwind's opacity modifiers working. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground: token("ground"),
        panel: token("panel"),
        glass: token("glass"),
        line: token("line"),
        rim: token("rim"),
        ink: token("ink"),
        muted: token("muted"),
        signal: token("signal"),
        "on-signal": token("on-signal"),
        "on-sky": token("on-sky"),
      },
      fontFamily: {
        sans: ["var(--font-inter)", "var(--font-thai, system-ui)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      keyframes: {
        // Hero entrances are CSS, not JS, so they play before hydration.
        "word-up": {
          from: { transform: "translateY(110%) rotate(6deg)" },
          to: { transform: "none" },
        },
        rise: {
          from: { opacity: "0", transform: "translateY(28px)" },
          to: { opacity: "1", transform: "none" },
        },
        drop: {
          from: { opacity: "0", transform: "translateY(-60px)" },
          to: { opacity: "1", transform: "none" },
        },
      },
      animation: {
        "word-up": "word-up 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        rise: "rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
        drop: "drop 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
