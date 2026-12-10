"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Info, MapPinned, Phone, X, PencilLine } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useBodyLock } from "@/lib/hooks";
import { Kunshe } from "@/components/ui/Characters";
import { Sparkle, Cloud, Confetti } from "@/components/ui/Decor";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";

export type DemoChannel = "whatsapp" | "phone" | "instagram" | "map" | "enroll";

const DemoContext = createContext<(channel: DemoChannel) => void>(() => {});

/** Открыть демонстрационное окно «Это пример сайта» (вместо перехода на реальные контакты). */
export function useDemo() {
  return useContext(DemoContext);
}

const look: Record<DemoChannel, { Icon: React.ComponentType<{ className?: string }>; cls: string }> = {
  whatsapp: { Icon: WhatsAppIcon, cls: "bg-whatsapp-700 text-white" },
  phone: { Icon: Phone, cls: "bg-sky text-white" },
  instagram: { Icon: InstagramIcon, cls: "bg-[linear-gradient(45deg,#FEDA75,#FA7E1E_25%,#D62976_55%,#962FBF_80%,#4F5BD5)] text-white" },
  map: { Icon: MapPinned, cls: "bg-sun text-grape" },
  enroll: { Icon: PencilLine, cls: "bg-coral text-white" },
};

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const [channel, setChannel] = useState<DemoChannel | null>(null);
  const okRef = useRef<HTMLButtonElement>(null);
  const open = channel !== null;
  useBodyLock(open);

  const show = useCallback((c: DemoChannel) => setChannel(c), []);
  const close = useCallback(() => setChannel(null), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    okRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        // в окне две кнопки — фокус не уходит наружу
        e.preventDefault();
        const btns = [...document.querySelectorAll<HTMLElement>("#demo-modal button")];
        const i = btns.indexOf(document.activeElement as HTMLElement);
        btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  const value = useMemo(() => show, [show]);
  const L = channel ? look[channel] : null;

  return (
    <DemoContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {open && L && channel ? (
          <motion.div
            className="fixed inset-0 z-[95] grid place-items-center bg-grape-900/55 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              id="demo-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-title"
              aria-describedby="demo-text"
              className="relative w-full max-w-[420px] overflow-hidden rounded-[36px_36px_36px_14px] bg-white px-6 pb-6 pt-24 text-center shadow-lift"
              initial={{ opacity: 0, y: 40, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 30, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
              {/* небо с облаками и талисманом */}
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(180deg,#CFEEFD,#EBF8FF)]">
                <Cloud className="absolute -left-4 top-10 w-24 animate-drift" />
                <Cloud className="absolute -right-6 top-4 w-20 animate-drift [animation-delay:-4s]" />
                <Confetti className="absolute right-12 top-12 w-16 opacity-90" />
                <Sparkle className="absolute left-16 top-4 w-4 animate-twinkle" color="#FFD23F" />
              </div>
              <Kunshe className="absolute left-1/2 top-3 w-[104px] -translate-x-1/2" />

              <button
                type="button"
                onClick={close}
                aria-label={t.common.close}
                className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-white/90 text-grape shadow-soft transition hover:scale-105"
              >
                <X className="size-5" aria-hidden="true" />
              </button>

              <span className={`relative mx-auto mt-6 inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 font-display text-sm font-extrabold ${L.cls}`}>
                <span className="grid size-7 place-items-center rounded-full bg-white/25">
                  <L.Icon className="size-4" />
                </span>
                {t.demo.channels[channel]}
              </span>
              <h2 id="demo-title" className="mt-3 text-[1.5rem] font-black">
                {t.demo.title}
              </h2>
              <p id="demo-text" className="mt-2 text-[0.96rem] leading-relaxed text-ink-soft">
                {t.demo.text}
              </p>
              <p className="mx-auto mt-3 flex w-fit items-center gap-2 rounded-2xl bg-sun-50 text-left px-3 py-1.5 text-[0.82rem] font-semibold text-sun-700">
                <Info className="size-4 shrink-0" aria-hidden="true" />
                {t.demo.hint}
              </p>
              <button ref={okRef} type="button" onClick={close} className="btn btn-primary mt-5 w-full">
                {t.demo.ok}
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </DemoContext.Provider>
  );
}
