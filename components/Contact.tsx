import { Mail, Phone, MapPin, Download } from "lucide-react";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import { profile } from "@/data/profile";

const methods = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: "Location", value: profile.location, href: undefined },
];

export function Contact() {
  return (
    <Section id="contact" title="Contact" subtitle="Let's work together" variant="dark" glow>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-10">
        <Reveal>
          <p className="text-center text-base leading-relaxed text-slate-300 sm:text-lg">
            I&apos;m currently open to new opportunities. Whether you have a
            question or just want to say hi, I&apos;ll try my best to get back to
            you!
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <Mail className="h-4 w-4" />
              Email Me
            </a>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-white/40 hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
            {methods.map((method) => {
              const Icon = method.icon;
              const card = (
                <div className="flex flex-col items-center gap-2 rounded-lg border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15">
                    <Icon className="h-5 w-5 text-accent" />
                  </span>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {method.label}
                  </p>
                  <p className="text-center text-sm font-medium text-white">
                    {method.value}
                  </p>
                </div>
              );

              if (method.href) {
                return (
                  <a
                    key={method.label}
                    href={method.href}
                    className="transition-transform hover:-translate-y-1"
                  >
                    {card}
                  </a>
                );
              }

              return <div key={method.label}>{card}</div>;
            })}
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="flex items-center justify-center gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
