"use client";

import { Fragment, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { LuChevronDown, LuGraduationCap } from "react-icons/lu";
import { education, experience, ui, type Job } from "@/lib/data";
import { formatMonth, useLang } from "@/lib/i18n";
import { Reveal, SectionTitle, container, ease, rise, stagger } from "./ui";

const line: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.5, ease } },
};

/** Dashed connector that draws itself between two jobs (desktop only). */
function Connector() {
  return (
    <motion.div
      aria-hidden
      variants={line}
      className="relative mx-3 mt-7 hidden w-12 shrink-0 origin-left border-t-2 border-dashed border-accent/50 md:block lg:w-20"
    >
      <span className="absolute -top-[5px] -right-1 h-2 w-2 rounded-full bg-accent" />
      <span className="anim-ping absolute -top-[5px] -right-1 h-2 w-2 rounded-full bg-accent" />
    </motion.div>
  );
}

function JobItem({ job }: { job: Job }) {
  const { lang, t } = useLang();
  return (
    <motion.div variants={rise} className="flex flex-1 gap-4">
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-cream text-xl">
        <job.type.icon />
      </div>
      <div>
        <p className="text-xs font-semibold text-accent">
          {formatMonth(job.start, lang)} – {formatMonth(job.end, lang)}
        </p>
        <h3 className="mt-1 font-bold">{job.role}</h3>
        <p className="text-xs font-semibold text-accent">
          {job.company} · {t(job.type.label)}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-body">{t(job.summary)}</p>
      </div>
    </motion.div>
  );
}

/** One row of the timeline: job, line, job, line, job — revealed in that order. */
function Row({ jobs }: { jobs: Job[] }) {
  return (
    <motion.div
      className="flex flex-col gap-10 md:flex-row md:items-start md:gap-0"
      variants={stagger(0.3)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {jobs.map((job, i) => (
        <Fragment key={job.company}>
          {i > 0 && <Connector />}
          <JobItem job={job} />
        </Fragment>
      ))}
      {/* Empty slots keep a short row aligned with the 3-column row above it. */}
      {Array.from({ length: 3 - jobs.length }, (_, i) => (
        <Fragment key={i}>
          <div aria-hidden className="mx-3 hidden w-12 shrink-0 md:block lg:w-20" />
          <div aria-hidden className="hidden flex-1 md:block" />
        </Fragment>
      ))}
    </motion.div>
  );
}

export default function Experience() {
  const { lang, t } = useLang();
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="experience" className={`${container} py-12 md:py-14`}>
      <SectionTitle>{t(ui.experienceTitle)}</SectionTitle>

      <div className="mt-12">
        <Row jobs={experience.slice(0, 3)} />
        <AnimatePresence initial={false}>
          {showAll && (
            <motion.div
              key="older"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="overflow-hidden"
            >
              <div className="pt-10 md:pt-12">
                <Row jobs={experience.slice(3)} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        aria-expanded={showAll}
        className="mx-auto mt-10 flex items-center gap-2 rounded-lg border border-line bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-ink"
      >
        {t(showAll ? ui.showLess : ui.showMore)}
        <motion.span animate={{ rotate: showAll ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <LuChevronDown className="text-accent" />
        </motion.span>
      </button>

      <Reveal className="mt-16">
        <h3 className="text-lg font-bold">{t(ui.educationTitle)}</h3>
      </Reveal>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {education.map((edu, i) => (
          <Reveal key={edu.school} delay={i * 0.1}>
            <div className="flex items-center gap-4 rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-[0_14px_28px_-16px_rgba(0,0,0,0.3)]">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream text-xl text-accent">
                <LuGraduationCap />
              </div>
              <div>
                <h4 className="font-bold">{edu.school}</h4>
                <p className="text-sm text-body">{t(edu.degree)}</p>
                <p className="mt-0.5 text-xs font-semibold text-accent">
                  {formatMonth(edu.start, lang)} – {formatMonth(edu.end, lang)}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
