"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Coffee, Apple, Soup, Cookie, Moon as MoonIcon, Info, CalendarDays, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photos, type MealId } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { AppleArt, CarrotArt, Citrus, Divider, LeafArt, Sparkle, palette } from "@/components/ui/Decor";

const meals: { id: MealId; Icon: LucideIcon; color: string; soft: string; ink: string }[] = [
  { id: "breakfast", Icon: Coffee, color: palette.sun, soft: "bg-sun-50", ink: "text-grape" },
  { id: "brunch", Icon: Apple, color: palette.pink, soft: "bg-pink-100/60", ink: "text-white" },
  { id: "lunch", Icon: Soup, color: palette.leaf, soft: "bg-leaf-50", ink: "text-white" },
  { id: "snack", Icon: Cookie, color: palette.orange, soft: "bg-orange-100/70", ink: "text-white" },
  { id: "dinner", Icon: MoonIcon, color: palette.purple, soft: "bg-grape-50", ink: "text-white" },
];

const photoShapes = [
  "rounded-[46%_54%_42%_58%/52%_44%_56%_48%]",
  "rounded-[56%_44%_52%_48%/44%_56%_44%_56%]",
  "rounded-[42%_58%_56%_44%/56%_48%_52%_44%]",
  "rounded-[52%_48%_44%_56%/48%_56%_44%_52%]",
  "rounded-[48%_52%_58%_42%/44%_52%_48%_56%]",
];

export function Food() {
  const { t } = useI18n();
  const [mealIdx, setMealIdx] = useState(0);
  const [day, setDay] = useState(0);
  const meal = meals[mealIdx];
  const m = t.food.meals[meal.id];

  return (
    <section id="food" aria-labelledby="food-title" className="section-clip relative bg-white">
      <Citrus className="absolute -right-8 top-10 hidden w-24 animate-spin-slower xl:block" />
      <LeafArt className="absolute left-[2%] top-16 hidden w-10 animate-sway xl:block" />
      <AppleArt className="absolute right-3 top-6 w-10 animate-float [--r:10deg] lg:hidden" />

      <div className="container-site screen">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:items-center lg:gap-10 xl:gap-14">
          {/* ── левая часть: заголовок, выбор приёма пищи, фото ── */}
          <div>
            <SectionHeading id="food-title" eyebrow={t.food.eyebrow} title={t.food.title} subtitle={t.food.subtitle} tone="leaf" />

            <div className="mt-6 grid gap-5 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] sm:items-center lg:mt-6 short:mt-4 short:gap-4">
              {/* выбор: телефон — горизонтальная лента со свайпом, sm+ — вертикальная «дорожка» */}
              <div role="tablist" aria-label={t.food.eyebrow} className="swipe-row !py-2 sm:!m-0 sm:!flex sm:!flex-col sm:!gap-2 sm:!overflow-visible sm:!p-0">
                {meals.map(({ id, Icon, color, ink }, i) => {
                  const on = i === mealIdx;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls="meal-panel"
                      onClick={() => setMealIdx(i)}
                      className={`group relative flex min-h-[52px] items-center gap-2.5 rounded-[20px] py-1.5 pl-1.5 pr-4 text-left transition-all duration-300 sm:w-full short:min-h-[46px] ${
                        on ? "bg-grape text-white shadow-[0_5px_0_#241868] sm:translate-x-2" : "bg-white text-grape shadow-soft ring-1 ring-grape-50 hover:-translate-y-0.5 sm:hover:translate-x-1"
                      }`}
                    >
                      <span className={`grid size-10 shrink-0 place-items-center rounded-[14px] transition-transform duration-300 group-hover:rotate-[-8deg] short:size-9 ${ink}`} style={{ background: color }}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block whitespace-nowrap font-display text-[0.98rem] font-extrabold leading-tight">{t.food.meals[id].name}</span>
                        <span className={`block font-display text-[0.75rem] font-bold ${on ? "text-white/70" : "text-ink-soft"}`}>{t.food.meals[id].time}</span>
                      </span>
                      <span className={`ml-auto hidden font-display text-[0.75rem] font-black sm:block ${on ? "text-sun" : "text-grape/30"}`}>{i + 1}/5</span>
                    </button>
                  );
                })}
              </div>

              {/* фото выбранного приёма пищи */}
              <div id="meal-panel" role="tabpanel" aria-live="polite" className="relative mx-auto w-full max-w-[330px] short:max-w-[270px]">
                <div className="relative aspect-square">
                  <span aria-hidden="true" className="absolute inset-[-5%] animate-morph opacity-70" style={{ background: meal.color }} />
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={meal.id}
                      className={`absolute inset-0 overflow-hidden shadow-lift ring-[6px] ring-white ${photoShapes[mealIdx]}`}
                      initial={{ opacity: 0, scale: 0.7, rotate: -14 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.8, rotate: 12 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    >
                      <Photo photo={photos.food[meal.id]} alt={m.dish} sizes="(max-width: 640px) 80vw, 330px" />
                    </motion.div>
                  </AnimatePresence>
                  <CarrotArt className="absolute -left-4 top-2 w-11 animate-float [--r:-14deg]" />
                  <Sparkle className="absolute -right-1 top-0 w-6 animate-twinkle" color={palette.sun} />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={meal.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="absolute -bottom-3 left-1/2 w-max max-w-[110%] -translate-x-1/2 rounded-full bg-white px-4 py-2 text-center font-display text-[0.9rem] font-extrabold text-grape shadow-lift ring-1 ring-grape-50"
                    >
                      {m.dish}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* ── меню на неделю ── */}
          <Reveal delay={0.1} className="relative">
            <div aria-hidden="true" className="absolute -inset-3 hidden animate-morph bg-leaf-50 sm:block lg:-inset-4" />
            <div className="relative rounded-[32px_32px_32px_12px] bg-white p-4 shadow-soft ring-1 ring-grape-50 sm:p-6 short:p-4">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 text-[1.2rem] font-black short:text-[1.1rem]">
                  <span className="grid size-9 place-items-center rounded-[12px] bg-leaf text-white">
                    <CalendarDays className="size-5" aria-hidden="true" />
                  </span>
                  {t.food.menuTitle}
                </h3>
                <span className="rotate-3 rounded-full bg-sun px-3 py-1 font-display text-[0.8rem] font-black text-grape shadow-[0_3px_0_#d9a400]">{t.food.menuBadge}</span>
              </div>

              <div role="tablist" aria-label={t.food.menuTitle} className="mt-4 grid grid-cols-5 gap-1.5 rounded-full bg-grape-50 p-1 short:mt-3">
                {t.food.days.map((d, i) => (
                  <button
                    key={d}
                    type="button"
                    role="tab"
                    aria-selected={day === i}
                    aria-label={t.food.daysFull[i]}
                    onClick={() => setDay(i)}
                    className={`relative min-h-10 rounded-full font-display text-[0.9rem] font-extrabold transition-colors ${day === i ? "text-white" : "text-grape hover:text-grape-700"}`}
                  >
                    {day === i ? (
                      <motion.span layoutId="day-pill" className="absolute inset-0 -z-0 rounded-full bg-grape" transition={{ type: "spring", stiffness: 500, damping: 36 }} />
                    ) : null}
                    <span className="relative">{d}</span>
                  </button>
                ))}
              </div>

              <p className="mt-3 font-display text-[0.95rem] font-extrabold text-grape short:mt-2">{t.food.daysFull[day]}</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.ol
                  key={day}
                  className="mt-2 grid gap-1.5"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.22 }}
                >
                  {meals.map(({ id, Icon, color, soft, ink }, i) => (
                    <li key={id} className={`flex items-center gap-3 rounded-[16px] px-2.5 py-2 short:py-1.5 ${soft}`}>
                      <span className={`grid size-8 shrink-0 place-items-center rounded-full ${ink}`} style={{ background: color }}>
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[0.75rem] font-extrabold uppercase tracking-wide text-ink-soft">{t.food.meals[id].name}</span>
                        <span className="block text-[0.92rem] font-semibold leading-snug text-ink">{t.food.menu[day][i]}</span>
                      </span>
                    </li>
                  ))}
                </motion.ol>
              </AnimatePresence>

              <p className="mt-3 flex items-start gap-2 text-[0.82rem] font-semibold text-ink-soft">
                <Info className="mt-0.5 size-4 shrink-0 text-leaf-700" aria-hidden="true" />
                {t.food.menuNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
      <Divider fill="#FFFCF6" kind="wave" />
    </section>
  );
}
