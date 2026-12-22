"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { Ui } from "@/data/content";

/** Both files come from scripts/build-cv.mjs. */
export const cvFiles = (ui: Ui) => [
  {
    href: "/cv.pdf",
    filename: "Santichai-Yarasit-CV.pdf",
    label: ui.designCv,
    hint: ui.designCvHint,
  },
  {
    href: "/cv-print.pdf",
    filename: "Santichai-Yarasit-CV-print.pdf",
    label: ui.printCv,
    hint: ui.printCvHint,
  },
];

/** A button that opens a choice of CV files. */
export function CvDownload({
  ui,
  label = ui.downloadCv,
  className,
  buttonClassName,
  placement = "bottom",
  align = "left",
}: {
  ui: Ui;
  label?: string;
  className?: string;
  buttonClassName?: string;
  placement?: "top" | "bottom";
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLUListElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    // On a phone the choices can open below the fold.
    panel.current?.scrollIntoView({ block: "nearest" });
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={cn("relative", open && "z-20", className)}
      onBlur={(event) => {
        // Close when Tab leaves; a click on empty space has no relatedTarget.
        const next = event.relatedTarget as Node | null;
        if (next && !event.currentTarget.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={label === ui.downloadCv ? undefined : ui.downloadCv}
        onClick={() => setOpen((v) => !v)}
        className={cn("btn", buttonClassName)}
      >
        <Download className="h-4 w-4" />
        {label}
        <ChevronDown
          className={cn(
            "h-4 w-4 transition-transform duration-300 motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            ref={panel}
            id={panelId}
            initial={{ opacity: 0, scale: 0.94, y: placement === "top" ? 8 : -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "absolute w-64 scroll-m-4 rounded-[18px] border border-rim/70 bg-black p-1.5 shadow-2xl",
              placement === "top" ? "bottom-full mb-2" : "top-full mt-2",
              align === "right" ? "right-0" : "left-0",
              placement === "top" ? "origin-bottom" : "origin-top"
            )}
          >
            {cvFiles(ui).map((file) => (
              <li key={file.href}>
                <a
                  href={file.href}
                  download={file.filename}
                  onClick={() => setOpen(false)}
                  className="focus-ring block rounded-[13px] px-4 py-3 text-left text-ink transition-colors hover:bg-glass"
                >
                  <span className="block text-sm font-semibold">{file.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{file.hint}</span>
                </a>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
