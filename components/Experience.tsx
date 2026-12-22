"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Reveal } from "./motion/Reveal";
import { Chip } from "./ui/Chip";
import type { Content } from "@/data/content";

export function Experience({ content }: { content: Content }) {
  const { experiences, ui } = content;
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 65%"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" className="relative h-full py-10 pl-6 pr-5 sm:pl-10 lg:py-12 lg:pr-0">
      {/* Runs off the right edge of the screen on desktop, as in the design. */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 w-full rounded-[20px] bg-panel lg:w-screen"
      />
      <h2 className="text-3xl font-bold tracking-[-0.02em]">{ui.work}</h2>

      <ol ref={ref} className="relative mt-10 space-y-14 pl-8 sm:pl-10">
        <div aria-hidden="true" className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-line">
          <motion.div
            style={{ scaleY: drawn }}
            className="motion-still h-full origin-top bg-signal"
          />
        </div>
        {experiences.map((job) => (
          <li key={`${job.company}-${job.start}`} className="relative">
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -30%" }}
              transition={{ type: "spring", stiffness: 400, damping: 14 }}
              className="motion-still absolute -left-8 top-2 h-3 w-3 rounded-full bg-signal ring-4 ring-panel sm:-left-10"
            />
            <Reveal>
              <p className="text-sm tabular-nums text-muted">
                {job.start} – {job.end}
              </p>
              <h3 className="mt-1 text-xl font-bold">{job.company}</h3>
              <p className="mt-1 font-medium text-signal">{job.position}</p>
              <p className="mt-4 max-w-[62ch] font-medium leading-relaxed">{job.summary}</p>
              <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-rim">
                {job.duties.map((duty) => (
                  <li key={duty}>{duty}</li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {job.projects.map((project) => (
                  <Chip key={project}>{project}</Chip>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
