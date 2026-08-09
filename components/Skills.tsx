import { Layout, Server, Database, Code, Wrench, type LucideIcon } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { skillCategories, type SkillCategory } from "@/data/skills";

const iconMap: Record<SkillCategory["iconName"], LucideIcon> = {
  Layout,
  Server,
  Database,
  Code,
  Wrench,
};

export function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="Technologies I work with" variant="tinted">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, idx) => {
          const Icon = iconMap[category.iconName];
          return (
            <Reveal key={category.name} delay={idx * 0.05}>
              <div className="h-full rounded-xl border border-border bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
