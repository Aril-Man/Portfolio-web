"use client";

import { Fragment } from "react";
import { motion } from "motion/react";
import { process, ui } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { SectionTitle, container, ease, pop, stagger } from "./ui";

export default function Process() {
  const { t } = useLang();
  return (
    <section id="process" className={`${container} py-12 md:py-14`}>
      <SectionTitle>{t(ui.processTitle)}</SectionTitle>

      {/* Steps pop in one by one, each dashed line drawing before the next step. */}
      <motion.div
        className="mt-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-0"
        variants={stagger(0.22)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {process.map((step, i) => (
          <Fragment key={step.title.en}>
            {i > 0 && (
              <motion.div
                aria-hidden
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.4, ease } } }}
                className="mx-2 mt-9 hidden flex-1 origin-left border-t-2 border-dashed border-accent/40 md:block"
              />
            )}
            <motion.div variants={pop} className="group flex w-44 shrink-0 flex-col items-center text-center">
              <div className="grid h-[72px] w-[72px] place-items-center rounded-full bg-cream text-2xl transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-6">
                <step.icon />
              </div>
              <span className="mt-4 text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-bold">{t(step.title)}</h3>
              <p className="mt-1 text-xs leading-relaxed text-body">{t(step.text)}</p>
            </motion.div>
          </Fragment>
        ))}
      </motion.div>
    </section>
  );
}
