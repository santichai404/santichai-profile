import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";
import { profile } from "@/data/profile";

// Experience and location are already in the hero.
const facts = [
  { label: "Education", value: profile.education },
  { label: "Availability", value: profile.availability },
  { label: "Nationality", value: profile.nationality },
  { label: "Age", value: String(profile.age) },
];

export function About() {
  return (
    <section id="about">
      <Reveal>
        <TiltCard className="glass p-6 sm:p-8">
          <h2 className="text-xl font-bold">About</h2>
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
