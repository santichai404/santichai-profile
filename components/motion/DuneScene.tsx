"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * One photo cut along its ridges, back to front. Every file is the full frame,
 * so the layers line up when still. `drift` is how far a layer lags the page
 * (as a share of the scene height) and `sway` how far it follows the mouse, in
 * px. Drift must shrink toward the front: a nearer layer may only ever rise
 * over the one behind it, otherwise the cut edge shows.
 */
const layers = [
  { src: "/dunes/sky.webp", drift: 0.42, sway: 4 },
  { src: "/dunes/back.webp", drift: 0.26, sway: 10 },
  { src: "/dunes/mid.webp", drift: 0.1, sway: 18 },
  { src: "/dunes/front.webp", drift: -0.06, sway: 30 },
];

function Layer({
  src,
  drift,
  sway,
  away,
  pointer,
  priority,
}: (typeof layers)[number] & {
  away: MotionValue<number>;
  pointer: MotionValue<number>;
  priority: boolean;
}) {
  const y = useTransform(away, (v) => `${v * drift * 100}svh`);
  const x = useTransform(pointer, (v) => v * sway);

  return (
    <motion.div style={{ x, y }} className="motion-still absolute inset-0">
      <Image
        src={src}
        alt=""
        fill
        quality={90}
        sizes="(min-width: 1024px) 105vw, 105svh"
        priority={priority}
        className={cn(
          "object-cover",
          // The sky lags far enough to expose its top edge; fade it into the backdrop.
          drift === layers[0].drift &&
            "[mask-image:linear-gradient(transparent,black_9%)]"
        )}
      />
    </motion.div>
  );
}

/**
 * A full-width section over the parallax dunes. The highest ridge sits at
 * `--ridge` from the top at any screen size.
 */
export function DuneScene({
  id,
  mode,
  className,
  children,
}: {
  id: string;
  /** `leave` drifts apart as the scene scrolls out, `enter` settles as it scrolls in. */
  mode: "leave" | "enter";
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset:
      mode === "leave" ? ["start start", "end start"] : ["start end", "end end"],
  });
  // 0 when the scene is at rest, 1 when it is a screen away.
  const away = useTransform(scrollYProgress, (p) =>
    mode === "leave" ? p : 1 - p
  );
  const pointer = useSpring(0, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.set(0.5 - event.clientX / window.innerWidth);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointer]);

  return (
    <section
      id={id}
      ref={ref}
      className={cn("relative isolate overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(#c4c4c4,#a4a4a4_var(--ridge),#0b0b0b_calc(var(--ridge)+12rem))]"
      >
        {/* 0.278 is the height of the highest ridge as a share of the photo's width. */}
        <div className="absolute left-1/2 top-[calc(var(--ridge)-0.278*var(--photo))] aspect-[2560/3842] w-[var(--photo)] -translate-x-1/2 [--photo:max(105vw,105svh)]">
          {layers.map((layer, index) => (
            <Layer
              key={layer.src}
              {...layer}
              away={away}
              pointer={pointer}
              priority={mode === "leave" && index < 2}
            />
          ))}
        </div>
        <div className="grain absolute inset-0" />
        {mode === "enter" ? (
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-ground to-transparent" />
        ) : null}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ground to-transparent" />
      </div>
      {children}
    </section>
  );
}
