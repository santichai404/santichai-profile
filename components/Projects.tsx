"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "./ui/Container";
import { Chip } from "./ui/Chip";
import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";
import { ProjectDialog } from "./ProjectDialog";
import type { Content } from "@/data/content";
import type { Project } from "@/data/projects";

export function Projects({ content }: { content: Content }) {
  const { projects, ui } = content;
  const [selected, setSelected] = useState<Project | null>(null);
  // The card that opened the dialog, so focus can return to it on close.
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-none tracking-[-0.04em]">
            {ui.projects}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.name} variant="flip" delay={(index % 3) * 0.1}>
              <TiltCard max={7} className="group h-full rounded-[20px]">
                {/* This surface is what grows into the dialog. */}
                <motion.div
                  layoutId={`project-${project.name}`}
                  aria-hidden="true"
                  style={{ borderRadius: 20 }}
                  className="absolute inset-0 -z-10 border border-line bg-glass"
                />
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelected(project);
                  }}
                  className="focus-ring relative flex h-full w-full flex-col rounded-[20px] p-6 text-left"
                >
                  <span className="flex w-full items-start justify-between gap-3 text-sm text-muted">
                    {project.category}
                    <ArrowUpRight className="h-5 w-5 shrink-0 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-signal motion-reduce:transform-none motion-reduce:transition-none" />
                  </span>
                  <span className="mt-6 text-xl font-bold leading-snug">{project.name}</span>
                  <span className="mt-2 flex-1 leading-relaxed text-muted">
                    {project.description}
                  </span>
                  <span className="mt-6 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </span>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Container>

      <ProjectDialog
        project={selected}
        closeLabel={ui.close}
        onClose={() => setSelected(null)}
        onCloseAutoFocus={() => triggerRef.current?.focus({ preventScroll: true })}
      />
    </section>
  );
}
