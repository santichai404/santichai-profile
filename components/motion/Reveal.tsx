"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const from = {
  up: { opacity: 0, y: 40 },
  flip: { opacity: 0, y: 60, rotateX: -35, transformPerspective: 900 },
  pop: { opacity: 0, y: 12, scale: 0.6 },
};

/** Plays its children in once, when they scroll into view. */
export function Reveal({
  children,
  className,
  variant = "up",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: keyof typeof from;
  delay?: number;
}) {
  return (
    <motion.div
      data-reveal
      className={cn("motion-still", className)}
      initial={from[variant]}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px" }}
      transition={
        variant === "pop"
          ? { type: "spring", stiffness: 380, damping: 18, delay }
          : { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
