"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { LuArrowRight } from "react-icons/lu";
import { profile, projects, ui, type Project } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { Reveal, SectionTitle, container } from "./ui";

/** Card that tilts in 3D toward the mouse pointer. */
function ProjectCard({ project }: { project: Project }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 16 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 16 });

  return (
    <motion.article
      initial="rest"
      animate="rest"
      whileHover="hover"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 12);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 12);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      className="h-full overflow-hidden rounded-2xl border border-line bg-white shadow-[0_6px_20px_-12px_rgba(0,0,0,0.2)] transition-shadow duration-300 hover:shadow-[0_24px_40px_-20px_rgba(0,0,0,0.35)]"
    >
      {/* Screenshot framed as a small browser window peeking out of the cream panel. */}
      <div className="h-56 bg-cream px-6 pt-6 md:h-64 lg:h-56">
        <div className="flex h-full flex-col overflow-hidden rounded-t-lg border border-b-0 border-line bg-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.4)]">
          <div className="flex h-5 shrink-0 items-center gap-1 border-b border-line px-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-ink/20" />
          </div>
          <div className="relative flex-1 overflow-hidden">
            <motion.div
              className="absolute inset-0 origin-top"
              variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                placeholder="blur"
                className="object-cover object-top"
              />
            </motion.div>
          </div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-bold">{project.name}</h3>
        <p className="text-xs font-semibold text-accent">{t(project.subtitle)}</p>
        <p className="mt-3 text-sm leading-relaxed text-body">{t(project.description)}</p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
          {project.stack.map((tech, i) => (
            <li key={tech} className="flex items-center gap-2">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-accent" />}
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function Work() {
  const { t } = useLang();
  return (
    <section id="work" className={`${container} py-12 md:py-14`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle>{t(ui.workTitle)}</SectionTitle>
        <Reveal delay={0.1}>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-semibold"
          >
            {t(ui.viewAll)}
            <LuArrowRight className="text-accent transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>

      {/* Flex-wrap instead of grid so a short last row is centered (5 cards = 3 + 2). */}
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {projects.map((project, i) => (
          <Reveal
            key={project.name}
            delay={(i % 3) * 0.12}
            className="w-full md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
