"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

const spring = { stiffness: 220, damping: 22 };

/** Leans toward the mouse in 3D, with a light that follows it. Touch is ignored. */
export function TiltCard({
  children,
  className,
  max = 5,
}: {
  children: React.ReactNode;
  className?: string;
  /** Largest lean, in degrees. */
  max?: number;
}) {
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const glow = useSpring(0, spring);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const light = useMotionTemplate`radial-gradient(340px circle at ${x}px ${y}px, rgb(255 255 255 / 0.13), transparent 70%)`;

  return (
    <motion.div
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        const px = event.clientX - box.left;
        const py = event.clientY - box.top;
        x.set(px);
        y.set(py);
        rotateY.set((px / box.width - 0.5) * 2 * max);
        rotateX.set((0.5 - py / box.height) * 2 * max);
        glow.set(1);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
        glow.set(0);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn("motion-still relative isolate", className)}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: light, opacity: glow }}
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      {children}
    </motion.div>
  );
}
