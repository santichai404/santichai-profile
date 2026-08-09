import { ArrowUp } from "lucide-react";
import { Container } from "./ui/Container";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">
      <Container className="py-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold text-white">
              {profile.firstName[0]}
              {profile.lastName[0]}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-slate-400">
              © {year} {profile.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-400 hover:text-accent transition-colors"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 hover:text-accent transition-colors"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-400 transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
