"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { Container } from "./ui/Container";
import { profile } from "@/data/profile";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#skills" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  // Section picked in the mobile menu, visited once the menu has closed.
  const pending = useRef<string | null>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50">
      <Container>
        {/* Always dark, because it crosses both bright sky and black sand. */}
        <div className="relative overflow-hidden rounded-[26px] border border-rim/50 bg-black/75 backdrop-blur-md">
          <div className="flex h-[3.25rem] items-center justify-between gap-4 pl-5 pr-1.5">
            <a href="#home" className="focus-ring rounded font-bold">
              {profile.firstName}
            </a>
            <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="focus-ring group relative rounded py-1 text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
                  />
                </a>
              ))}
            </nav>
            <a
              href="/cv.pdf"
              download
              className="focus-ring hidden h-10 items-center gap-2 rounded-full bg-signal px-4 text-sm font-semibold text-on-signal md:inline-flex"
            >
              <Download className="h-4 w-4" />
              CV
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Removing the tapped link cancels the browser's own smooth scroll,
              so the jump waits for the menu to finish closing. */}
          <AnimatePresence
            onExitComplete={() => {
              if (!pending.current) return;
              document.querySelector(pending.current)?.scrollIntoView();
              history.pushState(null, "", pending.current);
              pending.current = null;
            }}
          >
            {open ? (
              <motion.nav
                aria-label="Main"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden"
              >
                <div className="flex flex-col px-5 pb-5">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        pending.current = link.href;
                        setOpen(false);
                      }}
                      className="focus-ring border-t border-line py-3.5 text-lg font-medium"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a href="/cv.pdf" download onClick={() => setOpen(false)} className="btn btn-primary mt-2">
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </div>
              </motion.nav>
            ) : null}
          </AnimatePresence>

          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollYProgress }}
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-signal"
          />
        </div>
      </Container>
    </header>
  );
}
