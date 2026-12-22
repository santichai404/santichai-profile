"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Container } from "./ui/Container";
import { About } from "./About";
import { Skills } from "./Skills";
import { Experience } from "./Experience";
import type { Content } from "@/data/content";

/** Glass cards beside the Work panel, over slowly drifting sand. */
export function Overview({ content }: { content: Content }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div ref={ref} className="relative isolate overflow-hidden py-10">
      <motion.div
        aria-hidden="true"
        style={{ y }}
        className="motion-still absolute inset-0 -z-10 opacity-90 [mask-image:linear-gradient(transparent,black_20%,black_80%,transparent)]"
      >
        <Image src="/dunes/lower.webp" alt="" fill quality={90} sizes="100vw" className="object-cover" />
        <div className="grain absolute inset-0" />
      </motion.div>
      <Container className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="space-y-4">
          <About content={content} />
          <Skills content={content} />
        </div>
        <Experience content={content} />
      </Container>
    </div>
  );
}
