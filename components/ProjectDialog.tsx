"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { TechIcon } from "./icons/TechIcon";
import type { Project } from "@/data/projects";

export function ProjectDialog({
  project,
  closeLabel,
  onClose,
  onCloseAutoFocus,
}: {
  project: Project | null;
  closeLabel: string;
  onClose: () => void;
  /**
   * Where focus should land once the dialog closes. Radix restores focus to
   * its Trigger, and this dialog is opened from controlled state instead, so
   * without this focus falls to document.body.
   */
  onCloseAutoFocus: () => void;
}) {
  return (
    <Dialog.Root open={project !== null} onOpenChange={(open) => !open && onClose()}>
      {/* forceMount hands unmounting to AnimatePresence, so closing animates too. */}
      <AnimatePresence>
        {project ? (
          <Dialog.Portal forceMount key={project.name}>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
              />
            </Dialog.Overlay>
            <Dialog.Content
              forceMount
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                onCloseAutoFocus();
              }}
              className="fixed inset-x-4 top-1/2 z-[60] mx-auto max-w-xl -translate-y-1/2 outline-none"
            >
              <motion.div
                layoutId={`project-${project.name}`}
                aria-hidden="true"
                style={{ borderRadius: 24 }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute inset-0 border border-rim/70 bg-glass shadow-2xl"
              />
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
                className="relative max-h-[85svh] overflow-y-auto p-6 sm:p-9"
              >
                <p className="pr-12 text-sm text-muted">{project.category}</p>
                <Dialog.Title className="mt-2 pr-12 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                  {project.name}
                </Dialog.Title>
                <Dialog.Description className="mt-2 text-signal">
                  {project.company}
                </Dialog.Description>
                <p className="mt-6 leading-relaxed text-muted">{project.details}</p>
                {project.techStack.length > 0 ? (
                  <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
                    {project.techStack.map((tech) => (
                      <li key={tech} className="flex items-center gap-2">
                        <TechIcon name={tech} className="h-5 w-5" />
                        {tech}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <Dialog.Close
                  aria-label={closeLabel}
                  className="icon-btn absolute right-4 top-4 sm:right-6 sm:top-6"
                >
                  <X className="h-5 w-5" />
                </Dialog.Close>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
