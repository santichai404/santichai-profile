import { Briefcase, MapPin, GraduationCap, Calendar, Globe, Clock } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { profile } from "@/data/profile";

const facts = [
  { icon: Briefcase, label: "Experience", value: profile.experience },
  { icon: Calendar, label: "Age", value: `${profile.age} years` },
  { icon: Globe, label: "Nationality", value: profile.nationality },
  { icon: Clock, label: "Availability", value: profile.availability },
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: GraduationCap, label: "Education", value: profile.education },
];

export function About() {
  return (
    <Section id="about" title="About" subtitle="A bit about me" variant="default">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 shadow-card"
              >
                <fact.icon className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {fact.label}
                  </p>
                  <p className="text-sm font-medium text-primary">
                    {fact.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
