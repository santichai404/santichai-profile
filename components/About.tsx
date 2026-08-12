import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { SpecTable, type SpecRow } from "./ui/SpecTable";
import { profile } from "@/data/profile";

const facts: SpecRow[] = [
  { label: "Experience", value: profile.experience },
  { label: "Age", value: `${profile.age} years` },
  { label: "Nationality", value: profile.nationality },
  { label: "Availability", value: profile.availability },
  { label: "Location", value: profile.location },
  { label: "Education", value: profile.education },
];

export function About() {
  return (
    <Section id="about" label="About" heading="A bit about me" tone="ground">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal>
          <p className="max-w-[60ch] text-base leading-[1.7] text-muted sm:text-lg">
            {profile.summary}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <SpecTable rows={facts} />
        </Reveal>
      </div>
    </Section>
  );
}
