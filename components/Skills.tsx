import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";
import { TechIcon } from "./icons/TechIcon";
import { skillCategories } from "@/data/skills";

const LANGUAGES = "Languages";
const stack = skillCategories.filter((c) => c.name !== LANGUAGES);
const languages = skillCategories.find((c) => c.name === LANGUAGES);

export function Skills() {
  return (
    <section id="skills" className="space-y-4">
      <Reveal>
        <TiltCard className="glass p-6 sm:p-8">
          <h2 className="text-xl font-bold">Stack</h2>
          {stack.map((category) => (
            <div key={category.name} className="mt-6">
              <h3 className="text-sm text-muted">{category.name}</h3>
              <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(4.75rem,1fr))] gap-x-2 gap-y-4">
                {category.skills.map((skill, index) => (
                  <li key={skill}>
                    <Reveal
                      variant="pop"
                      delay={index * 0.05}
                      className="group flex flex-col items-center gap-2 text-center text-xs"
                    >
                      <span className="grid h-14 w-14 place-items-center rounded-[14px] border border-rim/60 bg-black/40 shadow-[inset_0_3px_4px_rgb(197_194_194/0.2)] transition duration-300 group-hover:-translate-y-1.5 group-hover:border-ink group-hover:shadow-[0_14px_24px_-10px_black] motion-reduce:transform-none motion-reduce:transition-none">
                        <TechIcon name={skill} className="h-7 w-7" />
                      </span>
                      {skill}
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </TiltCard>
      </Reveal>

      {languages ? (
        <Reveal>
          <TiltCard className="glass p-6 sm:p-8">
            <h2 className="text-xl font-bold">Programming languages</h2>
            <ul className="mt-4 grid list-inside list-disc grid-cols-2 gap-2 marker:text-signal">
              {languages.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </TiltCard>
        </Reveal>
      ) : null}
    </section>
  );
}
