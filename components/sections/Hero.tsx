"use client";

import { motion } from "motion/react";
import { ArrowDown, Baby, UtensilsCrossed, Languages, PencilLine } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { scrollToSection } from "@/lib/hooks";
import { Photo } from "@/components/ui/Photo";
import { Kunshe } from "@/components/ui/Characters";
import { Balloon, Cloud, Divider, Rainbow, Ring, SoftStar, Sparkle, Star3D, SunBurst, palette } from "@/components/ui/Decor";
import { useDemo } from "@/components/layout/DemoModal";

const ease = [0.22, 1, 0.36, 1] as const;
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

const titleColors = [palette.coral, palette.orange, palette.leaf, palette.sky, "#fff", palette.purple, palette.coral, palette.sky, palette.leaf, palette.orange];

/**
 * Главный экран. Десктоп: две колонки, весь экран целиком помещается под шапкой.
 * Телефон: бейдж → название → текст → кнопки → фото → факты.
 */
export function Hero() {
  const { t } = useI18n();
  const demo = useDemo();

  const facts = [
    { Icon: Baby, ...t.hero.facts.age, cls: "bg-sky text-white", shape: "rounded-[18px_26px_18px_26px]" },
    { Icon: UtensilsCrossed, ...t.hero.facts.food, cls: "bg-leaf text-white", shape: "rounded-[26px_18px_26px_18px]" },
    { Icon: Languages, ...t.hero.facts.langs, cls: "bg-coral text-white", shape: "rounded-[18px_26px_26px_18px]" },
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="section-clip relative bg-[linear-gradient(180deg,#CFEEFD_0%,#E6F6FE_48%,#FFF2B8_100%)]">
      {/* сказочное небо */}
      <SunBurst face className="absolute -left-10 -top-8 w-28 opacity-95 sm:w-32 lg:-left-6 lg:-top-4 lg:w-32" />
      <div className="absolute left-[34%] top-5 hidden animate-cloud lg:block">
        <Cloud className="w-32 animate-bob" />
      </div>
      <div className="absolute right-[8%] top-[52%] hidden animate-cloud [animation-delay:-12s] lg:block">
        <Cloud className="w-24 opacity-90" />
      </div>
      <Cloud className="absolute -right-8 top-14 w-24 animate-drift sm:w-28 lg:hidden" />
      <Balloon className="absolute bottom-20 left-[2%] hidden w-11 animate-float-slow xl:block" color={palette.coral} />
      <Balloon className="absolute bottom-28 left-[5.5%] hidden w-9 animate-float [animation-delay:-2s] xl:block" color={palette.sky} />
      <Sparkle className="absolute left-[46%] top-[18%] hidden w-6 animate-twinkle lg:block" color={palette.sun} />
      <Sparkle className="absolute left-[3%] top-[44%] hidden w-5 animate-twinkle [animation-delay:1.4s] lg:block" color={palette.sky} />

      <div className="container-site relative">
        <div className="grid items-center gap-x-10 pb-16 pt-6 sm:pt-10 lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:pb-14 lg:pt-6 xl:gap-x-16 short:pb-12 short:pt-3">
          {/* ── текст ── */}
          <div className="relative z-10">
            <motion.span {...fadeUp(0)} className="eyebrow bg-white text-grape shadow-soft ring-1 ring-grape-100">
              <span className="grid size-6 place-items-center rounded-full bg-sun">
                <Sparkle className="size-3.5" color={palette.grape} />
              </span>
              <span className="[overflow-wrap:anywhere]">{t.hero.badge}</span>
            </motion.span>

            <h1 id="hero-title" className="mt-4 short:mt-3">
              <span className="sr-only">{t.hero.titleKz} — </span>
              <motion.span
                aria-hidden="true"
                className="flex flex-wrap items-end gap-x-[0.18em] font-display text-[clamp(3.1rem,1.6rem+7.2vw,4.6rem)] font-black leading-[0.95] lg:text-[clamp(3.6rem,1.4rem+3.6vw,5.1rem)] short:!text-[3.6rem]"
                initial="hidden"
                animate="show"
                transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
              >
                {t.hero.titleKz.split(" ").map((word, wi) => (
                  <span key={wi} className="inline-flex whitespace-nowrap">
                    {[...word].map((ch, i) => {
                      const idx = wi * 5 + i;
                      return (
                        <motion.span
                          key={i}
                          variants={{ hidden: { opacity: 0, y: 30, rotate: -12 }, show: { opacity: 1, y: 0, rotate: idx % 2 ? 4 : -4 } }}
                          transition={{ type: "spring", stiffness: 300, damping: 14 }}
                          className="inline-block"
                        >
                          <span
                            className="inline-block animate-bob"
                            style={{
                              color: wi === 1 ? palette.grape : titleColors[idx],
                              animationDelay: `${idx * 0.22}s`,
                              textShadow: wi === 1 ? "0 4px 0 rgb(255 210 63 / 0.9)" : "0 4px 0 rgb(58 42 143 / 0.16)",
                            }}
                          >
                            {ch}
                          </span>
                        </motion.span>
                      );
                    })}
                  </span>
                ))}
              </motion.span>
              <motion.span {...fadeUp(0.35)} className="mt-2 block font-display text-[clamp(1.15rem,1rem+0.8vw,1.55rem)] font-extrabold text-ink short:text-[1.2rem]">
                {t.hero.titleSub}
              </motion.span>
            </h1>

            <motion.p {...fadeUp(0.45)} className="text-lead mt-4 max-w-[33rem] short:mt-2.5">
              {t.hero.subtitle}
            </motion.p>

            <motion.div {...fadeUp(0.55)} className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap short:mt-4">
              <button type="button" onClick={() => demo("enroll")} className="btn btn-primary group w-full sm:w-auto">
                <PencilLine className="size-5 transition-transform group-hover:-rotate-12" aria-hidden="true" />
                {t.hero.ctaEnroll}
              </button>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("about");
                }}
                className="btn btn-ghost w-full sm:w-auto"
              >
                {t.hero.ctaMore}
                <ArrowDown className="size-4 animate-bob" aria-hidden="true" />
              </a>
            </motion.div>

            {/* краткие факты (десктоп — под кнопками) */}
            <motion.ul {...fadeUp(0.65)} className="mt-7 hidden gap-3 lg:flex short:mt-5">
              {facts.map(({ Icon, value, label, cls, shape }) => (
                <li key={label} className={`flex items-center gap-2.5 bg-white py-2 pl-2 pr-4 shadow-soft ring-1 ring-grape-50 ${shape}`}>
                  <span className={`grid size-10 shrink-0 place-items-center rounded-[14px] ${cls}`}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="leading-tight">
                    <span className="block font-display text-[1.05rem] font-black text-grape">{value}</span>
                    <span className="block text-[0.78rem] font-semibold text-ink-soft">{label}</span>
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ── фото ── */}
          <motion.div
            className="relative isolate mx-auto mt-14 w-full max-w-[540px] lg:mt-0 lg:max-w-none"
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
          >
            <Rainbow className="absolute -top-[15%] left-1/2 -z-10 w-[104%] -translate-x-1/2" />
            <Ring className="absolute -bottom-6 -left-6 -z-10 w-24 animate-spin-slower lg:w-28" color={palette.leaf} />
            <SoftStar className="absolute -right-3 top-[8%] z-10 w-10 animate-wiggle lg:w-12" color={palette.coral} />

            {/* рамка-«облако»: цветная подложка и фото */}
            <div className="relative mx-auto aspect-[1.12] w-full lg:aspect-auto lg:h-[min(calc(100svh-var(--header-h)-150px),520px)] short:!h-[calc(100svh-var(--header-h)-120px)]">
              <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-2 rounded-[46%_54%_40%_60%/48%_42%_58%_52%] bg-sun" />
              <div className="absolute inset-0 overflow-hidden rounded-[46%_54%_40%_60%/48%_42%_58%_52%] bg-sky-50 shadow-lift ring-[6px] ring-white">
                <Photo photo={photos.hero} alt={t.hero.photoAlt} priority sizes="(max-width: 1024px) 92vw, 600px" className="object-[50%_60%]" />
              </div>
            </div>

            {/* наклейка «Открыта запись» */}
            <motion.button
              type="button"
              onClick={() => demo("enroll")}
              initial={{ opacity: 0, scale: 0, rotate: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.9 }}
              className="absolute -top-4 right-[6%] z-20 grid size-[92px] place-items-center rounded-full bg-coral p-2 text-center font-display text-[0.8rem] font-black leading-tight text-white shadow-[0_6px_0_#c22f28] ring-4 ring-white transition-transform hover:scale-105 sm:size-[104px] sm:text-[0.9rem]"
            >
              <span className="animate-pop">{t.hero.sticker}</span>
            </motion.button>

            {/* талисман Күнше машет рукой */}
            <motion.div
              className="absolute -bottom-10 -left-3 z-20 w-[clamp(96px,28vw,140px)] lg:-bottom-6 lg:-left-14 lg:w-[clamp(120px,11vw,160px)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.7 }}
            >
              <span className="absolute -right-10 -top-3 rounded-[18px_18px_18px_4px] bg-white px-3 py-1.5 font-display text-sm font-black text-grape shadow-soft ring-1 ring-grape-100">
                {t.hero.say}
              </span>
              <Kunshe className="w-full animate-float" />
            </motion.div>
            <Star3D className="absolute -bottom-4 right-[10%] z-20 w-12 animate-float [--r:10deg] lg:w-14" />
          </motion.div>

          {/* краткие факты (телефон) */}
          <motion.ul {...fadeUp(0.3)} className="mt-16 grid grid-cols-3 gap-2 lg:hidden">
            {facts.map(({ Icon, value, label, cls, shape }) => (
              <li key={label} className={`flex flex-col items-center gap-1.5 bg-white px-1.5 py-3 text-center shadow-soft ring-1 ring-grape-50 ${shape}`}>
                <span className={`grid size-10 place-items-center rounded-[14px] ${cls}`}>
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-[0.98rem] font-black leading-none text-grape">{value}</span>
                <span className="text-[0.72rem] font-semibold leading-tight text-ink-soft">{label}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <Divider fill="#FFFFFF" kind="clouds" />
    </section>
  );
}
