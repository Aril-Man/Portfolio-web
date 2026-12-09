"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { LuArrowRight, LuMenu, LuX } from "react-icons/lu";
import { nav, ui } from "@/lib/data";
import { setLang, useLang, type Lang } from "@/lib/i18n";
import { Magnetic, container, ease } from "./ui";

function LangToggle({ id }: { id: string }) {
  const { lang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t(ui.switchLang)}
      className="flex rounded-full border border-line bg-white p-0.5 text-xs font-semibold"
    >
      {(["en", "id"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`relative z-10 rounded-full px-2.5 py-1 transition-colors ${
            lang === l ? "text-white" : "text-body hover:text-ink"
          }`}
        >
          {lang === l && (
            <motion.span
              layoutId={`lang-pill-${id}`}
              className="absolute inset-0 -z-10 rounded-full bg-accent"
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
            />
          )}
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useLang();
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 20);
    // The contact section is short, so it may never reach the middle of the screen.
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) setActive("contact");
  });

  // Scroll spy: the section crossing the middle of the viewport is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-bg/85 shadow-[0_1px_0_#eee] backdrop-blur-md" : ""
        }`}
      >
        <nav className={`${container} flex h-20 items-center justify-between`}>
          <a href="#home" className="text-2xl font-extrabold tracking-tight">
            AF<span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
            {nav.map(({ id, label }) => (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  className={`transition-colors ${active === id ? "text-accent" : "hover:text-accent"}`}
                >
                  {t(label)}
                </a>
                {active === id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-2 mx-auto h-0.5 w-5 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 md:flex">
            <LangToggle id="desktop" />
            <Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white"
              >
                {t(ui.letsTalk)}
                <LuArrowRight className="text-accent transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
          </div>

          <button
            type="button"
            className="text-2xl md:hidden"
            aria-label={t(open ? ui.closeMenu : ui.openMenu)}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease }}
              className="overflow-hidden md:hidden"
            >
              <motion.ul
                className={`${container} flex flex-col gap-1 pb-6`}
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
              >
                {nav.map(({ id, label }) => (
                  <motion.li
                    key={id}
                    variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      className={`block py-2 text-lg font-medium ${active === id ? "text-accent" : ""}`}
                    >
                      {t(label)}
                    </a>
                  </motion.li>
                ))}
                <motion.li
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                  className="mt-3 flex items-center gap-4"
                >
                  <LangToggle id="mobile" />
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    {t(ui.letsTalk)} <LuArrowRight className="text-accent" />
                  </a>
                </motion.li>
              </motion.ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
