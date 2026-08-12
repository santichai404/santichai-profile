"use client";

import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import { Container } from "./ui/Container";
import { ThemeToggle } from "./ui/ThemeToggle";
import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const monogram = `${profile.firstName[0]}${profile.lastName[0]}`;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-ground/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          className="focus-ring inline-flex items-center gap-2 font-mono text-sm font-medium tracking-[0.1em] text-ink"
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-signal"
          />
          {monogram}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring label text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="/cv.pdf"
            download
            className="focus-ring hidden items-center gap-2 bg-signal px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-signal transition-opacity hover:opacity-90 md:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focus-ring inline-flex h-9 w-9 items-center justify-center border border-line text-ink md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div className="border-b border-line bg-ground md:hidden">
          <Container className="flex flex-col py-2">
            {navLinks.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="focus-ring flex items-baseline gap-4 border-b border-line py-4 text-lg font-medium text-ink last:border-b-0"
              >
                <span className="label nums text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            ))}
            <a
              href="/cv.pdf"
              download
              onClick={() => setOpen(false)}
              className="focus-ring mt-4 mb-2 inline-flex items-center justify-center gap-2 bg-signal px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-on-signal"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
