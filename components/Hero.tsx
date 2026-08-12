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
