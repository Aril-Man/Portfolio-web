"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { useAnimate } from "motion/react";

export type Lang = "en" | "id";
/** A piece of text in both languages. */
export type L = Record<Lang, string>;

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getLang(): Lang {
  const saved = localStorage.getItem("lang");
  if (saved === "en" || saved === "id") return saved;
  return navigator.language.toLowerCase().startsWith("id") ? "id" : "en";
}

export function setLang(lang: Lang) {
  localStorage.setItem("lang", lang);
  listeners.forEach((cb) => cb());
}

/** Static HTML is rendered in English; the saved/browser language takes over after hydration. */
export function useLang() {
  const lang = useSyncExternalStore(subscribe, getLang, (): Lang => "en");
  return { lang, t: (x: L) => x[lang] };
}

/** "2025-03" -> "Mar 2025" / "Mar 2025"; null -> "Present" / "Sekarang". */
export function formatMonth(ym: string | null, lang: Lang) {
  if (!ym) return lang === "id" ? "Sekarang" : "Present";
  const [y, m] = ym.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(new Date(y, m - 1));
}

/** Keeps <html lang> in sync and fades the content in when the language changes. */
export function LangFade({ children }: { children: ReactNode }) {
  const { lang } = useLang();
  const [scope, animate] = useAnimate();
  const first = useRef(true);

  useEffect(() => {
    document.documentElement.lang = lang;
    if (first.current) {
      first.current = false;
      return;
    }
    animate(scope.current, { opacity: [0, 1] }, { duration: 0.35 });
  }, [lang, animate, scope]);

  return <div ref={scope}>{children}</div>;
}
