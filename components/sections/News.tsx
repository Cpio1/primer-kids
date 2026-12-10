"use client";

import { motion } from "motion/react";
import { CalendarDays, Info, ChevronsRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { Balloon, Divider, Sparkle, palette } from "@/components/ui/Decor";

type Key = "creativity" | "autumn" | "sport" | "robotics";

const news: { key: Key; tag: string; frame: string; tilt: string }[] = [
  { key: "creativity", tag: "bg-pink text-white", frame: "rounded-[28px_28px_28px_10px]", tilt: "lg:rotate-[-1deg]" },
  { key: "autumn", tag: "bg-orange text-white", frame: "rounded-[28px_10px_28px_28px]", tilt: "lg:rotate-[1deg] lg:translate-y-3" },
  { key: "sport", tag: "bg-leaf text-white", frame: "rounded-[10px_28px_28px_28px]", tilt: "lg:rotate-[-1deg]" },
  { key: "robotics", tag: "bg-sky text-white", frame: "rounded-[28px_28px_10px_28px]", tilt: "lg:rotate-[1deg] lg:translate-y-3" },
];

export function News() {
  const { t } = useI18n();

  return (
    <section id="news" aria-labelledby="news-title" className="section-clip relative bg-white">
      <Balloon className="absolute left-[2%] top-20 hidden w-10 animate-float-slow xl:block" color={palette.orange} />
      <Balloon className="absolute right-[3%] top-12 hidden w-12 animate-float xl:block" color={palette.sky} />
      <Sparkle className="absolute right-5 top-8 w-5 animate-twinkle lg:hidden" color={palette.orange} />

      <div className="container-site screen">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="news-title" eyebrow={t.news.eyebrow} title={t.news.title} subtitle={t.news.subtitle} tone="orange" />
          <p className="flex max-w-md items-start gap-2 rounded-[18px] bg-sun-50 px-4 py-2.5 text-[0.85rem] font-semibold text-sun-700 ring-1 ring-sun-100">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {t.news.note}
          </p>
        </div>

        <ul className="swipe-row mt-5 lg:!m-0 lg:mt-8 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:!px-0 lg:!pb-4 short:mt-5">
          {news.map(({ key, tag, frame, tilt }, i) => {
            const n = t.news.items[key];
            return (
              <motion.li
                key={key}
                className={`w-[min(76vw,280px)] lg:w-auto ${tilt}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -6% 0px" }}
                transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.08 }}
              >
                <article className={`group relative flex h-full flex-col overflow-hidden bg-milk p-2 shadow-soft ring-1 ring-grape-50 transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-lift ${frame}`}>
                  <div className={`relative aspect-[1.4] overflow-hidden short:aspect-[1.7] ${frame}`}>
                    <Photo photo={photos.news[key]} alt={n.title} sizes="(max-width: 1024px) 76vw, 290px" className="transition-transform duration-700 group-hover:scale-110" />
                    <span className={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-0.5 font-display text-[0.76rem] font-black shadow-soft ${tag}`}>{n.tag}</span>
                    <span className="absolute bottom-2.5 right-2.5 rotate-[-4deg] rounded-full bg-white/95 px-2.5 py-0.5 font-display text-[0.7rem] font-black uppercase tracking-wide text-coral shadow-soft">
                      {t.news.sample}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-2 pb-2 pt-3 short:pt-2">
                    <p className="flex items-center gap-1.5 font-display text-[0.75rem] font-bold text-ink-soft">
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                      {n.date}
                    </p>
                    <h3 className="mt-1 text-[1.08rem] font-extrabold leading-tight">{n.title}</h3>
                    <p className="mt-1 text-[0.86rem] leading-snug text-ink-soft">{n.text}</p>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </ul>
        <p className="mt-1 flex items-center justify-end gap-1 font-display text-[0.8rem] font-bold text-ink-soft lg:hidden">
          {t.clubs.swipe}
          <ChevronsRight className="size-4 animate-nudge" aria-hidden="true" />
        </p>
      </div>
      <Divider fill="#FFFCF6" kind="scallop" />
    </section>
  );
}
