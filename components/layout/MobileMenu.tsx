"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  House, Smile, GraduationCap, Users, Apple, Palette, HeartHandshake, Camera, Megaphone, FileText, MapPin, type LucideIcon,
} from "lucide-react";
import { sections, type SectionId } from "@/lib/site";
import { useI18n } from "@/lib/i18n";
import { useBodyLock } from "@/lib/hooks";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Cloud, Organic, Sparkle, Star3D } from "@/components/ui/Decor";
import { Kunshe } from "@/components/ui/Characters";
import { LangSwitch } from "./LangSwitch";
import { useDemo } from "./DemoModal";

const ease = [0.22, 1, 0.36, 1] as const;

/** У каждого пункта — своя иконка, цвет и форма плитки */
const itemLook: Record<SectionId, { Icon: LucideIcon; tile: string; shape: string }> = {
  top: { Icon: House, tile: "bg-sky text-white", shape: "rounded-[22px_30px_22px_30px]" },
  about: { Icon: Smile, tile: "bg-coral text-white", shape: "rounded-[30px_22px_30px_22px]" },
  programs: { Icon: GraduationCap, tile: "bg-[#8B6CF0] text-white", shape: "rounded-[22px_30px_30px_22px]" },
  groups: { Icon: Users, tile: "bg-orange text-white", shape: "rounded-[30px_22px_22px_30px]" },
  food: { Icon: Apple, tile: "bg-leaf text-white", shape: "rounded-[22px_30px_22px_30px]" },
  clubs: { Icon: Palette, tile: "bg-pink text-white", shape: "rounded-[30px_22px_30px_22px]" },
  teachers: { Icon: HeartHandshake, tile: "bg-sky-700 text-white", shape: "rounded-[22px_30px_30px_22px]" },
  gallery: { Icon: Camera, tile: "bg-mint text-white", shape: "rounded-[30px_22px_22px_30px]" },
  news: { Icon: Megaphone, tile: "bg-coral-700 text-white", shape: "rounded-[22px_30px_22px_30px]" },
  documents: { Icon: FileText, tile: "bg-grape text-sun", shape: "rounded-[30px_22px_30px_22px]" },
  contacts: { Icon: MapPin, tile: "bg-sun text-grape", shape: "rounded-[22px_30px_30px_22px]" },
};

/** Бургер ↔ крестик */
export function BurgerIcon({ open, morphIn = false, className = "" }: { open: boolean; morphIn?: boolean; className?: string }) {
  const tr = { type: "spring", stiffness: 420, damping: 28 } as const;
  const top = { burger: { y: 5, rotate: 0 }, x: { y: 10.7, rotate: 45 } };
  const mid = { burger: { opacity: 1, scaleX: 1 }, x: { opacity: 0, scaleX: 0.2 } };
  const bot = { burger: { y: 16.4, rotate: 0 }, x: { y: 10.7, rotate: -45 } };
  const pick = <T,>(v: { burger: T; x: T }) => (open ? v.x : v.burger);
  const init = <T,>(v: { burger: T; x: T }) => (morphIn ? v.burger : false);
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <motion.rect x="3" width="18" height="2.6" rx="1.3" fill="currentColor" initial={init(top)} animate={pick(top)} style={{ originX: "50%", originY: "50%" }} transition={{ ...tr, delay: morphIn ? 0.12 : 0 }} />
      <motion.rect x="3" y="10.7" width="18" height="2.6" rx="1.3" fill="currentColor" initial={init(mid)} animate={pick(mid)} style={{ originX: "50%" }} transition={{ ...tr, delay: morphIn ? 0.12 : 0 }} />
      <motion.rect x="3" width="18" height="2.6" rx="1.3" fill="currentColor" initial={init(bot)} animate={pick(bot)} style={{ originX: "50%", originY: "50%" }} transition={{ ...tr, delay: morphIn ? 0.12 : 0 }} />
    </svg>
  );
}

/**
 * Игровое мобильное меню: панель раскрывается кругом из кнопки-бургера,
 * плитки разделов «выпрыгивают» по очереди. Доступность: dialog, ловушка фокуса, Escape.
 */
export function MobileMenu({
  open, onClose, onNavigate, active, returnFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: SectionId) => void;
  active: string | null;
  returnFocusRef?: RefObject<HTMLButtonElement | null>;
}) {
  const { t } = useI18n();
  const demo = useDemo();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useBodyLock(open);

  useEffect(() => {
    if (!open) return;
    const returnTo = returnFocusRef?.current;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = [...panelRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1024 && onClose();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      returnTo?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.common.menuTitle}
          className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-[linear-gradient(170deg,#38B6F2_0%,#4A37A8_55%,#241868_100%)] lg:hidden"
          initial={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 38px) 32px)" }}
          animate={reduce ? { opacity: 1 } : { clipPath: "circle(160% at calc(100% - 38px) 32px)" }}
          exit={reduce ? { opacity: 0 } : { clipPath: "circle(0% at calc(100% - 38px) 32px)" }}
          transition={{ duration: reduce ? 0.15 : 0.5, ease }}
        >
          {/* декор */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <Organic className="absolute -right-24 top-20 w-72 opacity-20" color="#FFD23F" variant={1} />
            <Organic className="absolute -left-28 bottom-24 w-72 opacity-15" color="#FF7BAC" />
            <Cloud className="absolute -left-6 top-[38%] w-24 opacity-25 animate-drift" />
            <Sparkle className="absolute left-[44%] top-[70px] w-4 animate-twinkle" color="#FFD23F" />
            <Sparkle className="absolute bottom-44 right-[14%] w-5 animate-twinkle [animation-delay:1s]" color="#fff" />
          </div>

          <div className="relative flex min-h-full flex-col pb-[calc(18px+var(--safe-bottom))] pt-[env(safe-area-inset-top)]">
            <div className="container-site flex h-[var(--header-h)] shrink-0 items-center justify-between gap-1.5">
              <span className="inline-flex min-w-0 rounded-[16px] bg-white px-2.5 py-1 shadow-soft">
                <Logo className="[&_svg]:!size-8 [&>span>span:first-child]:!text-[1.1rem]" />
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <LangSwitch id="lang-mobile-menu" className="!bg-white !ring-white/40" />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label={t.common.closeMenu}
                  className="grid size-12 place-items-center rounded-full bg-sun text-grape shadow-[0_4px_0_#d9a400] transition-transform active:scale-90"
                >
                  <BurgerIcon open morphIn className="size-6" />
                </button>
              </div>
            </div>

            <nav aria-label="Mobile" className="container-site mt-3 flex-1">
              <ul className="grid grid-cols-2 gap-2.5 min-[400px]:gap-3">
                {sections.map((id, i) => {
                  const { Icon, tile, shape } = itemLook[id];
                  const isActive = active === id;
                  return (
                    <motion.li
                      key={id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22, scale: 0.85, rotate: i % 2 ? 4 : -4 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.12 + i * 0.035 }}
                      className={id === "top" ? "col-span-2" : ""}
                    >
                      <a
                        href={`#${id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(id);
                        }}
                        aria-current={isActive ? "true" : undefined}
                        className={`group flex min-h-[54px] items-center gap-2 px-1.5 py-1.5 font-display text-[0.86rem] font-extrabold min-[360px]:gap-2.5 min-[360px]:px-2 min-[360px]:text-[0.98rem] leading-tight shadow-[0_4px_0_rgb(0_0_0/0.16)] transition-transform duration-200 active:translate-y-[3px] active:shadow-none min-[400px]:text-[1.04rem] ${shape} ${
                          isActive ? "bg-sun text-grape" : "bg-white text-grape"
                        }`}
                      >
                        <span className={`grid size-8 shrink-0 place-items-center rounded-[12px] min-[360px]:size-9 transition-transform duration-300 group-active:rotate-12 ${tile}`}>
                          <Icon className="size-[18px]" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1 hyphens-auto">{t.nav[id]}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              className="container-site mt-5 flex shrink-0 items-end gap-3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45, ease }}
            >
              <div className="relative -mb-1 hidden w-[84px] shrink-0 min-[360px]:block">
                <Kunshe className="w-full animate-float" />
                <Star3D className="absolute -right-2 -top-2 w-7 animate-wiggle" face={false} />
              </div>
              <button
                type="button"
                onClick={() => demo("whatsapp")}
                className="mb-2 flex min-h-[56px] min-w-0 flex-1 items-center gap-2.5 rounded-[22px_32px_26px_32px] bg-[linear-gradient(135deg,#4BEA92,#22C063_45%,#128C4A)] py-1.5 pl-1.5 pr-3 text-left font-display text-[1rem] font-extrabold leading-tight text-white shadow-[0_5px_0_#0b5c30] transition-transform active:translate-y-[3px]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#1FB85A]">
                  <WhatsAppIcon className="size-6" />
                </span>
                {t.contacts.buttons.whatsapp}
              </button>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
