import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Chip } from "./ui/Chip";
import { experiences } from "@/data/experiences";

export function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      count={`${String(experiences.length).padStart(2, "0")} Roles`}
      heading="Where I've worked"
      tone="ground"
    >
      <div className="relative">
        {/* Ruler rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-0 top-2 hidden w-px bg-line sm:block"
        />
        <div className="space-y-12 sm:space-y-16">
          {experiences.map((exp, index) => (
            <Reveal key={`${exp.company}-${exp.start}`} delay={index * 0.05}>
              <article className="relative sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2.5 hidden h-px w-5 bg-signal sm:block"
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(140px,22%)_1fr] sm:gap-6">
                  <p className="label nums text-muted">
                    {exp.start} — {exp.end}
                  </p>

                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-ink">
                      {exp.position}
                    </h3>
                    <p className="label mt-1.5 text-data-ink">{exp.company}</p>

                    <p className="mt-4 max-w-[62ch] text-sm leading-[1.7] text-muted">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {exp.duties.map((duty) => (
                        <li
                          key={duty}
                          className="flex max-w-[62ch] gap-3 text-sm leading-[1.65] text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-px w-3 shrink-0 bg-line-strong"
                          />
                          {duty}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5">
                      <p className="label mb-2.5 text-muted">Key projects</p>
                      <div className="flex flex-wrap gap-2">
                        {exp.projects.map((project) => (
                          <Chip key={project}>{project}</Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
