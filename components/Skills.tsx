"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LuEllipsis } from "react-icons/lu";
import { featuredSkills, skillGroups, ui, type Skill } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { SectionTitle, container, ease, rise, stagger } from "./ui";

// --brand lets CSS hover states use each technology's own colour.
const brand = (skill: Skill) => ({ "--brand": skill.color }) as CSSProperties;

export default function Skills() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <section id="skills" className={`${container} py-12 md:py-14`}>
      <SectionTitle>{t(ui.skillsTitle)}</SectionTitle>

      <motion.div
        className="mt-12 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-9"
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {featuredSkills.map((skill) => (
          <motion.div
            key={skill.name}
            variants={rise}
            whileHover={{ y: -6 }}
            style={brand(skill)}
            className="group flex aspect-square flex-col items-center justify-center gap-3 rounded-xl border border-line bg-white shadow-[0_4px_14px_-8px_rgba(0,0,0,0.15)] transition-[border-color,box-shadow] duration-300 hover:border-(--brand) hover:shadow-[0_14px_28px_-14px_rgba(0,0,0,0.3)]"
          >
            <skill.icon className="text-3xl transition-colors duration-300 group-hover:text-(--brand)" />
            <span className="text-xs font-medium">{skill.name}</span>
          </motion.div>
        ))}

        <motion.button
          type="button"
          variants={rise}
          whileHover={{ y: -6 }}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="flex aspect-square flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-accent/50 bg-cream text-accent transition-colors hover:border-accent"
        >
          <motion.span animate={{ rotate: open ? 90 : 0 }} transition={{ duration: 0.4, ease }}>
            <LuEllipsis className="text-3xl" />
          </motion.span>
          <span className="text-xs font-semibold">{t(open ? ui.less : ui.more)}</span>
        </motion.button>
      </motion.div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="all-skills"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pt-12 md:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.title.en}>
                  <h3 className="mb-4 text-sm font-semibold tracking-wider text-body uppercase">{t(group.title)}</h3>
                  <motion.ul className="flex flex-wrap gap-3" variants={stagger(0.04)} initial="hidden" animate="show">
                    {group.items.map((skill) => (
                      <motion.li
                        key={skill.name}
                        variants={rise}
                        whileHover={{ y: -3 }}
                        style={brand(skill)}
                        className="group inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium transition-colors hover:border-(--brand)"
                      >
                        <skill.icon className="transition-colors group-hover:text-(--brand)" />
                        {skill.name}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
