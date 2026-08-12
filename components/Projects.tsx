"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Chip } from "./ui/Chip";
import { ProjectDialog } from "./ProjectDialog";
import SpotlightCard from "./reactbits/SpotlightCard/SpotlightCard";
import { projects, type Project } from "@/data/projects";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  // The card that opened the dialog, so focus can return to it on close.
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <Section
      id="projects"
      label="Selected work"
      count={`${String(projects.length).padStart(2, "0")} Projects`}
      heading="Things I've built"
      tone="panel"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const visibleTech = project.techStack.slice(0, 3);
          const overflow = project.techStack.length - visibleTech.length;

          return (
            <Reveal key={project.name} delay={index * 0.04}>
              <SpotlightCard
                className="group h-full rounded-none border border-line bg-ground p-0 transition-colors hover:border-line-strong"
                spotlightColor="rgba(255, 107, 53, 0.12)"
              >
                <button
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelected(project);
                  }}
                  className="focus-ring relative flex h-full w-full flex-col p-5 text-left"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 bottom-5 w-px scale-y-0 bg-signal transition-transform duration-300 group-hover:scale-y-100 group-focus-within:scale-y-100"
                  />

                  <span className="flex items-start justify-between gap-3">
                    <span className="label nums text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-signal-ink" />
                  </span>

                  <span className="label mt-4 block text-signal-ink">
                    {project.category}
                  </span>
                  <span className="mt-1.5 block text-lg font-semibold tracking-[-0.015em] text-ink">
                    {project.name}
                  </span>
                  <span className="mt-2.5 block flex-1 text-sm leading-[1.65] text-muted">
                    {project.description}
                  </span>

                  <span className="mt-5 flex flex-wrap gap-2">
                    {visibleTech.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                    {overflow > 0 ? <Chip>+{overflow}</Chip> : null}
                  </span>
                </button>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <ProjectDialog
        project={selected}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        onCloseAutoFocus={() => triggerRef.current?.focus()}
      />
    </Section>
  );
}
