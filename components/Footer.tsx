import { ArrowUp } from "lucide-react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();
  const monogram = `${profile.firstName[0]}${profile.lastName[0]}`;

  return (
    <footer className="border-t border-line bg-ground">
      <Container className="flex flex-col items-center justify-between gap-4 py-7 sm:flex-row">
        <p className="label nums text-muted">
          {monogram} · © {year} {profile.name}
        </p>
        <div className="flex items-center gap-4">
          <p className="label text-muted">Built with Next.js</p>
          <a
            href="#home"
            aria-label="Back to top"
            className="focus-ring inline-flex h-8 w-8 items-center justify-center border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
