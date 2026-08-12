import { Mail, Download } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { SpecTable, type SpecRow } from "./ui/SpecTable";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import { profile } from "@/data/profile";

const methods: SpecRow[] = [
  {
    label: "Email",
    value: (
      <a
        href={`mailto:${profile.email}`}
        className="focus-ring font-mono text-xs text-data-ink underline-offset-4 hover:underline"
      >
        {profile.email}
      </a>
    ),
  },
  {
    label: "Phone",
    value: (
      <a
        href={profile.phoneHref}
        className="focus-ring font-mono text-xs text-data-ink underline-offset-4 hover:underline"
      >
        {profile.phone}
      </a>
    ),
  },
  {
    label: "Location",
    value: <span className="font-mono text-xs text-muted">{profile.location}</span>,
  },
];

export function Contact() {
  return (
    <Section id="contact" label="Contact" tone="ground">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <Reveal>
          <div>
            <h2 className="max-w-[16ch] text-balance text-[clamp(28px,5vw,44px)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              Open to new opportunities.
            </h2>
            <p className="mt-6 max-w-[52ch] text-base leading-[1.7] text-muted">
              Whether you have a question about a role, a project, or just want
              to say hi, I&apos;ll get back to you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="focus-ring inline-flex items-center gap-2 bg-signal px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-on-signal transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
              <a
                href="/cv.pdf"
                download
                className="focus-ring inline-flex items-center gap-2 border border-line px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:border-line-strong hover:bg-panel"
              >
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <SpecTable rows={methods} />
            <div className="mt-6 flex gap-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="focus-ring inline-flex h-10 w-10 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
