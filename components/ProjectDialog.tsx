"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Chip } from "./ui/Chip";
import type { Project } from "@/data/projects";

export function ProjectDialog({
  project,
  onOpenChange,
  onCloseAutoFocus,
}: {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
  /**
   * Where focus should land once the dialog closes. Radix restores focus to
   * its DialogTrigger, and this dialog is opened from controlled state rather
   * than a trigger, so without this focus falls to document.body.
   */
  onCloseAutoFocus?: () => void;
}) {
  return (
    <Dialog open={project !== null} onOpenChange={onOpenChange}>
      <DialogContent
        onCloseAutoFocus={(event) => {
          if (!onCloseAutoFocus) return;
          event.preventDefault();
          onCloseAutoFocus();
        }}
      >
        {project ? (
          <>
            <DialogHeader className="space-y-0 text-left">
              <p className="label text-signal-ink">{project.category}</p>
              <DialogTitle className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-ink">
                {project.name}
              </DialogTitle>
              <DialogDescription className="label mt-2 text-muted">
                {project.company}
              </DialogDescription>
            </DialogHeader>

            <p className="mt-5 text-sm leading-[1.7] text-muted">
              {project.details}
            </p>

            <div className="mt-6 border-t border-line pt-4">
              <p className="label mb-2.5 text-muted">Stack</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
