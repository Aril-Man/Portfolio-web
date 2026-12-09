"use client";

import { motion } from "motion/react";
import { traits, ui } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import AboutIllustration from "./illustrations/AboutIllustration";
import { Reveal, SectionTitle, container, pop, stagger } from "./ui";

export default function About() {
  const { t } = useLang();
  return (
    <section id="about" className={`${container} grid items-center gap-12 py-12 md:grid-cols-2`}>
      <Reveal x={-40} y={0} className="mx-auto w-full max-w-[440px]">
        <AboutIllustration />
      </Reveal>

      <div>
        <SectionTitle>{t(ui.aboutTitle)}</SectionTitle>
        <Reveal delay={0.1} x={30} y={0}>
          <p className="mt-8 max-w-lg leading-relaxed text-body">{t(ui.aboutText)}</p>
        </Reveal>
        <motion.ul
          className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          {traits.map(({ icon: Icon, label }) => (
            <motion.li key={label.en} variants={pop} className="group flex items-center gap-2.5 text-sm font-medium">
              <Icon className="shrink-0 text-xl text-accent transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125" />
              {t(label)}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
