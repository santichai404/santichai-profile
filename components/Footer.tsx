import { ArrowUp } from "lucide-react";
import { Container } from "./ui/Container";
import type { Content } from "@/data/content";

export function Footer({ content }: { content: Content }) {
  const { profile, ui } = content;
  return (
    <footer className="bg-ground">
      <Container className="flex items-center justify-between gap-4 py-7 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" aria-label={ui.backToTop} className="icon-btn">
          <ArrowUp className="h-4 w-4" />
        </a>
      </Container>
    </footer>
  );
}
