"use client";

import type { ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export const pop: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

export const stagger = (gap: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});

export const container = "mx-auto w-full max-w-[1200px] px-6";

/** Fades/slides its children in once when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  x = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Orange underline that draws itself left to right when it enters the viewport. */
export function Underline({ className = "", delay = 0.2 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      className={`absolute left-0 h-[3px] origin-left rounded-full bg-accent ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease }}
    />
  );
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Reveal>
      <h2 className="relative inline-block text-2xl font-bold tracking-tight md:text-3xl">
        {children}
        <Underline className="-bottom-2 w-10" />
      </h2>
    </Reveal>
  );
}

/** Pulls its child slightly toward the mouse pointer. */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15 });
  const sy = useSpring(y, { stiffness: 220, damping: 15 });

  return (
    <motion.div
      className="inline-block"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** SVG part entrance: fades and rises into place. Pass the delay via `custom`. */
export const appear: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: (delay: number = 0) => ({ opacity: 1, y: 0, transition: { delay, duration: 0.6, ease } }),
};

/** SVG part entrance: springs up from a smaller size. */
export const grow: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  show: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay, type: "spring", stiffness: 160, damping: 15 },
  }),
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: (delay: number = 0) => ({ opacity: 1, transition: { delay, duration: 0.6 } }),
};

/** Spread onto a motion SVG element: <motion.g {...at(0.4)}> */
export const at = (delay: number, variants: Variants = appear) => ({ variants, custom: delay });
