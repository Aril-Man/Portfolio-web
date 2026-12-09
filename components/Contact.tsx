"use client";

import { FaLinkedinIn } from "react-icons/fa";
import { LuHeart, LuMail, LuPhone } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { profile, ui } from "@/lib/data";
import { useLang } from "@/lib/i18n";
import { Magnetic, Reveal, Underline, container } from "./ui";

const socials = [
  { label: "GitHub", href: profile.github, icon: SiGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, icon: LuMail },
];

export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contact" className="mt-10 bg-cream">
      <div className={`${container} grid gap-10 py-14 md:grid-cols-3 md:items-center`}>
        <Reveal>
          <h2 className="text-2xl leading-snug font-bold tracking-tight md:text-3xl">
            {t(ui.contactTitle)}{" "}
            <span className="relative inline-block text-accent">
              {t(ui.contactAccent)}
              <Underline className="-bottom-1 w-full" delay={0.5} />
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-4 text-sm font-medium">
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-3 transition-colors hover:text-accent">
                <LuMail className="text-lg" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 transition-colors hover:text-accent">
                <LuPhone className="text-lg" /> {profile.phone}
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h3 className="font-bold">{t(ui.connect)}</h3>
          <div className="mt-4 flex gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <Magnetic key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-lg border-2 border-ink bg-white text-lg transition-all duration-300 hover:-translate-y-1 hover:bg-ink hover:text-white"
                >
                  <Icon />
                </a>
              </Magnetic>
            ))}
          </div>
        </Reveal>
      </div>

      <footer className="border-t border-accent/10 py-6 text-center text-xs text-body">
        © 2026 {profile.fullName}. {t(ui.rights)}{" "}
        <LuHeart aria-hidden className="anim-beat inline-block fill-accent align-[-2px] text-accent" />
      </footer>
    </section>
  );
}
