"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from "motion/react";
import { LuArrowRight, LuDownload } from "react-icons/lu";
import { profile, ui } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import HeroIllustration from "./illustrations/HeroIllustration";
import { container, ease } from "./ui";

const sequence: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const letter: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.6, ease } },
};

/** Each letter rises out of a mask, one after another. */
function Letters({ text }: { text: string }) {
  return (
    <span aria-hidden className="inline-flex overflow-hidden pb-[0.08em]">
      {text.split("").map((c, i) => (
        <motion.span key={i} variants={letter} className="inline-block">
          {c}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 50, damping: 20 });
  const y = useSpring(my, { stiffness: 50, damping: 20 });

  return (
    <section
      id="home"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth - 0.5) * -24);
        my.set((e.clientY / window.innerHeight - 0.5) * -24);
      }}
      className={`${container} grid items-center gap-10 pt-28 pb-8 md:grid-cols-2 md:pt-32`}
    >
      <motion.div variants={sequence} initial="hidden" animate="show">
        <motion.p variants={item} className="relative inline-block font-semibold">
          {t(ui.hi)}
          <span className="absolute -bottom-1 left-0 h-[3px] w-7 rounded-full bg-accent" />
        </motion.p>

        <motion.h1
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}
          aria-label={`${profile.firstName} ${profile.lastName}`}
          className="mt-4 flex flex-wrap gap-x-4 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        >
          <Letters text={profile.firstName} />
          <span className="relative text-accent">
            <Letters text={profile.lastName} />
            <motion.span
              aria-hidden
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { delay: 0.5, duration: 0.6, ease } },
              }}
              className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-accent/25"
            />
          </span>
        </motion.h1>

        <motion.p variants={item} className="mt-5 text-lg font-semibold text-ink/80">
          {profile.headline}
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-md leading-relaxed text-body">
          {t(ui.heroText)}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(242,107,31,0.8)] transition hover:-translate-y-0.5 hover:bg-accent-dark"
          >
            {t(ui.viewWork)}
            <LuArrowRight className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={profile.cv}
            download
            className="group inline-flex items-center gap-2 rounded-lg border-2 border-ink px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-ink hover:text-white"
          >
            {t(ui.downloadCv)}
            <LuDownload className="text-accent transition-transform group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </motion.div>

      <motion.div style={{ x, y }} className="mx-auto w-full max-w-[560px]">
        <HeroIllustration />
      </motion.div>
    </section>
  );
}
