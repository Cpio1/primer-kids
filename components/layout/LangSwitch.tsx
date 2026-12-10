"use client";

import { motion } from "motion/react";
import { useI18n, type Lang } from "@/lib/i18n";

const options: { value: Lang; label: string; full: string; html: string }[] = [
  { value: "kz", label: "KZ", full: "Қазақша", html: "kk" },
  { value: "ru", label: "RU", full: "Русский", html: "ru" },
];

export function LangSwitch({ id = "lang", className = "" }: { id?: string; className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="radiogroup" aria-label={t.common.langSwitch} className={`relative inline-flex rounded-full bg-grape-50 p-1 ring-1 ring-grape-100 ${className}`}>
      {options.map((o) => {
        const active = lang === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.full}
            lang={o.html}
            onClick={() => setLang(o.value)}
            className={`relative z-10 min-h-9 min-w-9 rounded-full px-2 min-[360px]:min-w-11 min-[360px]:px-3 font-display text-sm font-extrabold transition-colors ${
              active ? "text-white" : "text-grape hover:text-grape-700"
            }`}
          >
            {active ? (
              <motion.span
                layoutId={`${id}-pill`}
                className="absolute inset-0 -z-10 rounded-full bg-grape shadow-[0_4px_12px_-4px_rgba(58,42,143,.6)]"
                transition={{ type: "spring", stiffness: 500, damping: 36 }}
              />
            ) : null}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
