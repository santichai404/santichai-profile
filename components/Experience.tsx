import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { experiences } from "@/data/experiences";

export function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="Where I've worked" variant="default">
      <div className="relative">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-border sm:left-4" />
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <Reveal key={`${exp.company}-${exp.start}`} delay={idx * 0.05}>
              <div className="relative pl-10 sm:pl-12">
                <span className="absolute left-0 top-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-surface sm:left-1">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <p className="text-sm font-medium text-accent">
                  {exp.start} — {exp.end}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{exp.position}</h3>
                <p className="text-sm text-muted">{exp.company}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {exp.summary}
                </p>
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted mb-2">
                    Key Projects
                  </p>
                  <ul className="space-y-1">
                    {exp.projects.map((project) => (
                      <li
                        key={project}
                        className="flex items-start gap-2 text-sm text-primary"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {project}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
