"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { ProjectModal } from "./ProjectModal";
import { projects, type Project } from "@/data/projects";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="projects" title="Projects" subtitle="Things I've built" variant="tinted">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => {
          const visibleTech = project.techStack.slice(0, 3);
          const overflow = project.techStack.length - visibleTech.length;
          return (
            <Reveal key={project.name} delay={idx * 0.05}>
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`${project.name} details`}
                className="group flex h-full w-full flex-col rounded-xl border border-border bg-surface p-6 text-left shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-medium uppercase tracking-widest text-accent">
                    {project.category}
                  </p>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </div>
                <h3 className="mt-2 text-lg font-semibold">{project.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {visibleTech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                  {overflow > 0 && (
                    <span className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted">
                      +{overflow}
                    </span>
                  )}
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
