import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { Chip } from "./ui/Chip";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <Section
      id="skills"
      label="Stack"
      count={`${String(skillCategories.length).padStart(2, "0")} Categories`}
      heading="Technologies I work with"
      tone="panel"
    >
      <div className="border-t border-line">
        {skillCategories.map((category, index) => (
          <Reveal key={category.name} delay={index * 0.04}>
            <div className="grid grid-cols-1 gap-3 border-b border-line py-5 sm:grid-cols-[minmax(120px,20%)_1fr] sm:gap-6 sm:py-6">
              <div className="flex items-baseline gap-3">
                <span className="label nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="label text-signal-ink">{category.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Chip key={skill}>{skill}</Chip>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
