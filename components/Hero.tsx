"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { Container } from "./ui/Container";
import { CvDownload } from "./CvDownload";
import { DuneScene } from "./motion/DuneScene";
import { TiltCard } from "./motion/TiltCard";
import type { Content } from "@/data/content";

export function Hero({ content }: { content: Content }) {
  const { profile, projects, ui } = content;
  const contacts = [
    { label: ui.email, value: profile.email, href: `mailto:${profile.email}` },
    { label: ui.phone, value: profile.phone, href: profile.phoneHref },
  ];
  const stats = [
    { label: ui.experience, value: profile.experience },
    { label: ui.projects, value: String(projects.length) },
    { label: ui.basedIn, value: profile.location },
  ];

  const { scrollY } = useScroll();
  // The portrait outruns the page, so it reads as the nearest thing in the scene.
  const portraitY = useTransform(scrollY, (v) => v * -0.12);

  return (
    <DuneScene id="home" mode="leave" className="min-h-svh pb-20">
      <Container className="grid grid-cols-[minmax(0,7rem)_1fr] gap-x-5 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-x-12">
        <motion.div
          style={{ y: portraitY }}
          className="motion-still col-start-1 row-start-1 pt-24 md:row-span-2 md:pt-28"
        >
          <div className="relative animate-drop motion-reduce:animate-none">
            <TiltCard
              max={8}
              className="group h-56 overflow-hidden shadow-2xl md:h-[32rem]"
            >
              <Image
                src="/profile.jpg"
                alt={`${ui.portraitOf} ${profile.name}`}
                fill
                priority
                sizes="(min-width: 768px) 420px, 180px"
                className="-z-10 object-cover object-top grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0 motion-reduce:transition-none"
              />
            </TiltCard>
            <span
              aria-hidden="true"
              className="absolute -left-3 -top-3 grid h-12 w-12 place-items-center rounded-full bg-white text-sm font-bold text-black shadow-lg md:-left-7 md:h-[4.5rem] md:w-[4.5rem] md:text-xl"
            >
              {profile.firstName[0]}
              {profile.lastName[0]}
            </span>
          </div>
        </motion.div>

        {/* Dark text: this block ends where the dunes begin. On phones the
            tagline spans both columns under the portrait. */}
        <div className="col-span-2 col-start-1 row-start-1 grid min-h-[var(--ridge)] grid-cols-subgrid content-start pb-10 pt-24 text-on-sky md:col-span-1 md:col-start-2 md:content-end md:pt-28">
          <div className="col-start-2 flex h-56 flex-col justify-center md:col-start-1 md:col-end-[-1] md:h-auto">
            <p
              className="animate-rise text-sm font-semibold motion-reduce:animate-none md:text-lg"
              style={{ animationDelay: "0.35s" }}
            >
              {profile.role}
            </p>
            <h1 className="mt-1 text-[clamp(2.1rem,7.2vw,5.5rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              {[profile.firstName, profile.lastName].map((word, index) => (
                <span
                  key={word}
                  className="mr-[0.16em] inline-block overflow-hidden pb-[0.12em] pr-[0.06em] align-top last:mr-0"
                >
                  <span
                    className="inline-block origin-bottom-left animate-word-up motion-reduce:animate-none"
                    style={{ animationDelay: `${0.15 + index * 0.12}s` }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>
          </div>
          <p
            className="col-span-full mt-5 max-w-[54ch] animate-rise text-base font-medium leading-relaxed motion-reduce:animate-none md:mt-3 md:text-lg"
            style={{ animationDelay: "0.5s" }}
          >
            {profile.tagline}
          </p>
        </div>

        <div
          className="col-span-2 row-start-2 animate-rise motion-reduce:animate-none md:col-span-1 md:col-start-2"
          style={{ animationDelay: "0.65s" }}
        >
          <TiltCard className="glass max-w-xl px-5 py-4 sm:px-7 sm:py-5">
            <dl className="space-y-2">
              {contacts.map((contact) => (
                <div
                  key={contact.label}
                  className="flex flex-row-reverse items-baseline justify-between gap-4 text-sm sm:text-base"
                >
                  <dt className="shrink-0 text-muted">{contact.label}</dt>
                  <dd className="min-w-0">
                    <a
                      href={contact.href}
                      className="focus-ring relative break-all rounded underline decoration-rim underline-offset-4 transition-colors hover:decoration-signal"
                    >
                      {contact.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </TiltCard>

          <div className="mt-6 flex flex-wrap gap-3">
            <CvDownload ui={ui} buttonClassName="btn-primary" />
            <a href="#contact" className="btn btn-ghost">
              <Mail className="h-4 w-4" />
              {ui.getInTouch}
            </a>
          </div>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-sm text-muted">{stat.label}</dt>
                <dd className="mt-0.5 text-lg font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </DuneScene>
  );
}
