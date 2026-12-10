"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { sections, type SectionId } from "@/lib/site";
import { useI18n } from "@/lib/i18n";

/** В строке: lg — 4 пункта, xl — 6 пунктов; остальное — в меню «Ещё». */
const always: SectionId[] = ["top", "about", "programs", "groups"];
const wide: SectionId[] = ["food", "clubs"];

export function DesktopNav({ active, onNavigate }: { active: string | null; onNavigate: (id: SectionId) => void }) {
  const { t } = useI18n();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!moreRef.current?.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const linkCls = (on: boolean) =>
    `relative min-h-11 items-center whitespace-nowrap rounded-full px-2.5 font-display text-[0.92rem] font-bold transition-colors xl:px-3 ${
      on ? "text-grape" : "text-ink/75 hover:text-grape"
    }`;

  const overflow = sections.filter((id) => !always.includes(id));
  const moreActive = active !== null && overflow.includes(active as SectionId);

  return (
    <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
      {[...always, ...wide].map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(id);
          }}
          aria-current={active === id ? "true" : undefined}
          className={`${linkCls(active === id)} ${wide.includes(id) ? "hidden xl:inline-flex" : "inline-flex"}`}
        >
          {t.nav[id]}
          {active === id ? (
            <motion.span
              layoutId="nav-dot"
              className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-5 rounded-full bg-sun"
              transition={{ type: "spring", stiffness: 500, damping: 40 }}
            />
          ) : null}
        </a>
      ))}

      <div ref={moreRef} className="relative">
        <button
          type="button"
          aria-expanded={moreOpen}
          aria-haspopup="true"
          onClick={() => setMoreOpen((v) => !v)}
          className={`${linkCls(moreActive)} inline-flex gap-1`}
        >
          {t.common.more}
          <ChevronDown className={`size-4 transition-transform ${moreOpen ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        <AnimatePresence>
          {moreOpen ? (
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16 }}
              className="absolute right-0 top-[calc(100%+10px)] w-56 rounded-3xl bg-white p-2 shadow-lift ring-1 ring-grape-100"
            >
              {overflow.map((id) => (
                <li key={id} className={wide.includes(id) ? "xl:hidden" : ""}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setMoreOpen(false);
                      onNavigate(id);
                    }}
                    className={`flex min-h-11 items-center rounded-2xl px-4 font-display font-bold transition-colors hover:bg-grape-50 ${
                      active === id ? "bg-grape-50 text-grape" : "text-ink/80"
                    }`}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </div>
    </nav>
  );
}
