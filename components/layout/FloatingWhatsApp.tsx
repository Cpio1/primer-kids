"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useI18n } from "@/lib/i18n";
import { useInView } from "@/lib/hooks";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Sparkle } from "@/components/ui/Decor";
import { useDemo } from "./DemoModal";

/**
 * Плавающая кнопка WhatsApp: «капля» с пульсом, искоркой и подсказкой-облачком.
 * Демо-поведение: открывает окно «Это пример сайта». Прячется на первом экране и в «Контактах».
 */
export function FloatingWhatsApp() {
  const { t } = useI18n();
  const demo = useDemo();
  const [past, setPast] = useState(false);
  const [hint, setHint] = useState(false);
  const inContacts = useInView("contacts", "0px 0px -30% 0px");

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = past && !inContacts;

  // подсказка появляется один раз ненадолго
  useEffect(() => {
    if (!visible) return;
    const a = setTimeout(() => setHint(true), 1200);
    const b = setTimeout(() => setHint(false), 5200);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 30 }}
          transition={{ type: "spring", stiffness: 340, damping: 22 }}
          className="fixed bottom-[calc(16px+var(--safe-bottom))] right-[max(16px,env(safe-area-inset-right))] z-40 flex items-center gap-2 lg:bottom-7 lg:right-7"
        >
          <AnimatePresence>
            {hint ? (
              <motion.span
                initial={{ opacity: 0, x: 12, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.9 }}
                className="pointer-events-none rounded-[18px_18px_4px_18px] bg-white px-3.5 py-2 font-display text-[0.85rem] font-extrabold text-grape shadow-lift ring-1 ring-grape-100"
              >
                {t.fab.whatsapp}
              </motion.span>
            ) : null}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => demo("whatsapp")}
            aria-label={t.fab.whatsapp}
            className="relative grid size-[60px] place-items-center rounded-[46%_54%_50%_50%/55%_48%_52%_45%] bg-[linear-gradient(140deg,#4BEA92,#22C063_45%,#128C4A)] text-white shadow-[0_6px_0_#0b5c30,0_16px_28px_-10px_rgba(18,140,74,0.7)] ring-4 ring-white transition-transform hover:scale-105 active:translate-y-1 active:scale-95"
          >
            <span aria-hidden="true" className="absolute inset-0 -z-10 animate-wa-pulse rounded-[inherit] bg-[#22C063]" />
            <WhatsAppIcon className="relative size-8" />
            <Sparkle className="absolute -right-1.5 -top-2 w-5 animate-twinkle" color="#FFD23F" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
