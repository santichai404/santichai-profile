import { Mail } from "lucide-react";
import { Container } from "./ui/Container";
import { CvDownload } from "./CvDownload";
import { DuneScene } from "./motion/DuneScene";
import { Reveal } from "./motion/Reveal";
import { TiltCard } from "./motion/TiltCard";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import type { Content } from "@/data/content";

export function Contact({ content }: { content: Content }) {
  const { profile, ui } = content;
  const methods = [
    { label: ui.email, value: profile.email, href: `mailto:${profile.email}` },
    { label: ui.phone, value: profile.phone, href: profile.phoneHref },
    { label: ui.location, value: profile.location },
  ];
  const socials = [
    { label: "GitHub", href: profile.socials.github, Icon: GithubIcon },
    { label: "LinkedIn", href: profile.socials.linkedin, Icon: LinkedinIcon },
  ];

  return (
    <DuneScene id="contact" mode="enter" className="min-h-svh pb-24">
      <Container>
        <div className="flex min-h-[var(--ridge)] flex-col justify-end pb-12 pt-44 text-on-sky">
          <Reveal>
            <h2 className="max-w-[13ch] text-balance text-[clamp(2.1rem,8vw,6rem)] font-bold leading-[1.02] tracking-[-0.04em]">
              {ui.contactHeading}
            </h2>
            <p className="mt-5 max-w-[50ch] text-base font-medium leading-relaxed md:text-lg">
              {ui.contactText}
            </p>
          </Reveal>
        </div>
        <Reveal>
          <TiltCard className="glass grid max-w-3xl gap-8 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
            <dl className="space-y-3">
              {methods.map((method) => (
                <div key={method.label} className="grid grid-cols-[5rem_1fr] gap-3">
                  <dt className="text-muted">{method.label}</dt>
                  <dd className="min-w-0">
                    {method.href ? (
                      <a
                        href={method.href}
                        className="focus-ring break-all rounded underline decoration-rim underline-offset-4 transition-colors hover:decoration-signal"
                      >
                        {method.value}
                      </a>
                    ) : (
                      method.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="relative flex flex-wrap gap-3 md:max-w-[12rem]">
              <a href={`mailto:${profile.email}`} className="btn btn-primary w-full sm:w-auto md:w-full">
                <Mail className="h-4 w-4" />
                {ui.emailMe}
              </a>
              <CvDownload
                ui={ui}
                placement="top"
                className="w-full sm:w-auto md:w-full"
                buttonClassName="btn-ghost w-full"
              />
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="icon-btn"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </TiltCard>
        </Reveal>
      </Container>
    </DuneScene>
  );
}
