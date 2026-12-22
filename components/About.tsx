import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";
import type { Content } from "@/data/content";

export function About({ content }: { content: Content }) {
  const { profile, ui } = content;
  // Experience and location are already in the hero.
  const facts = [
    { label: ui.education, value: profile.education },
    { label: ui.availability, value: profile.availability },
    { label: ui.nationality, value: profile.nationality },
    { label: ui.age, value: String(profile.age) },
  ];

  return (
    <section id="about">
      <Reveal>
        <TiltCard className="glass p-6 sm:p-8">
          <h2 className="text-xl font-bold">{ui.about}</h2>
          <p className="mt-4 leading-relaxed text-muted">{profile.summary}</p>
          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            {facts.map((fact) => (
              <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-3">
                <dt className="text-muted">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </TiltCard>
      </Reveal>
    </section>
  );
}
