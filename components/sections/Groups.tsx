"use client";

import type { ComponentType } from "react";
import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Camel, Chick, StarKid, Swallow } from "@/components/ui/Characters";
import { Cloud, Divider, Sparkle, palette } from "@/components/ui/Decor";

type Key = "balapan" | "botakan" | "karlygash" | "zhuldyz";

const groups: {
  key: Key;
  Mascot: ComponentType<{ className?: string }>;
  stage: string;
  ring: string;
  badge: string;
  dot: string;
  shape: string;
  stageShape: string;
}[] = [
  {
    key: "balapan",
    Mascot: Chick,
    stage: "bg-[linear-gradient(160deg,#FFF6C7,#FFE27A)]",
    ring: "ring-sun-100",
    badge: "bg-orange text-white",
    dot: palette.orange,
    shape: "rounded-[36px_36px_36px_14px]",
    stageShape: "rounded-[30px_30px_50%_50%/30px_30px_22%_22%]",
  },
  {
    key: "botakan",
    Mascot: Camel,
    stage: "bg-[linear-gradient(160deg,#FFE9D6,#FFC79A)]",
    ring: "ring-orange-100",
    badge: "bg-coral text-white",
    dot: palette.coral,
    shape: "rounded-[36px_14px_36px_36px]",
    stageShape: "rounded-[30px_30px_44%_56%/30px_30px_24%_18%]",
  },
  {
    key: "karlygash",
    Mascot: Swallow,
    stage: "bg-[linear-gradient(160deg,#DDF3FF,#9FD9FA)]",
    ring: "ring-sky-100",
    badge: "bg-sky-700 text-white",
    dot: palette.sky,
    shape: "rounded-[14px_36px_36px_36px]",
    stageShape: "rounded-[30px_30px_56%_44%/30px_30px_18%_24%]",
  },
  {
    key: "zhuldyz",
    Mascot: StarKid,
    stage: "bg-[linear-gradient(160deg,#EDE7FF,#C7B8FF)]",
    ring: "ring-grape-100",
    badge: "bg-grape text-sun",
    dot: palette.purple,
    shape: "rounded-[36px_36px_14px_36px]",
    stageShape: "rounded-[30px_30px_50%_50%/30px_30px_22%_22%]",
  },
];

export function Groups() {
  const { t } = useI18n();

  return (
    <section id="groups" aria-labelledby="groups-title" className="section-clip relative bg-sky-50">
      <div className="absolute left-[4%] top-10 hidden animate-cloud lg:block">
        <Cloud className="w-28" />
      </div>
      <div className="absolute right-[6%] top-24 hidden animate-cloud [animation-delay:-18s] lg:block">
        <Cloud className="w-20" />
      </div>
      <Cloud className="absolute -right-6 top-6 w-20 animate-drift lg:hidden" />

      <div className="container-site screen">
        <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} subtitle={t.groups.subtitle} tone="orange" align="center" />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5 short:mt-6">
          {groups.map(({ key, Mascot, stage, ring, badge, dot, shape, stageShape }, i) => {
            const g = t.groups.items[key];
            return (
              <motion.li
                key={key}
                initial={{ opacity: 0, y: 40, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ type: "spring", stiffness: 200, damping: 17, delay: i * 0.09 }}
              >
                <article
                  className={`group relative flex h-full items-center gap-3 bg-white p-3 shadow-soft ring-4 transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-0.8deg] sm:flex-col sm:items-stretch sm:gap-0 sm:p-3 ${ring} ${shape}`}
                >
                  {/* «сцена» с талисманом */}
                  <div className={`relative grid h-[118px] w-[118px] shrink-0 place-items-center overflow-hidden sm:h-[150px] sm:w-auto lg:h-[clamp(130px,19svh,170px)] ${stage} ${stageShape}`}>
                    <span aria-hidden="true" className="dots-bg absolute inset-0 opacity-40" />
                    <Sparkle className="absolute left-3 top-3 w-4 animate-twinkle" color="#fff" />
                    <Sparkle className="absolute bottom-6 right-4 w-3 animate-twinkle [animation-delay:1.2s]" color="#fff" />
                    <div className="relative w-[78%] max-w-[120px] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110 sm:w-[46%] lg:w-[52%]">
                      <Mascot className="w-full animate-float" />
                    </div>
                  </div>

                  <div className="min-w-0 sm:px-2 sm:pb-2 sm:pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 font-display text-[0.8rem] font-black ${badge}`}>{g.age}</span>
                      <span className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-ink-soft">
                        <span className="size-1.5 rounded-full" style={{ background: dot }} />
                        {g.meaning}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[1.45rem] font-black leading-none sm:text-[1.6rem]" lang="kk">
                      {g.name}
                    </h3>
                    <p className="mt-1.5 text-[0.88rem] leading-snug text-ink-soft">{g.text}</p>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <Divider fill="#FFFFFF" kind="scallop" />
    </section>
  );
}
