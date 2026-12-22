import { ArrowUp } from "lucide-react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-ground">
      <Container className="flex items-center justify-between gap-4 py-7 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" aria-label="Back to top" className="icon-btn">
          <ArrowUp className="h-4 w-4" />
        </a>
      </Container>
    </footer>
  );
}
