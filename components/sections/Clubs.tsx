"use client";

import { motion } from "motion/react";
import { Languages, Music2, Bot, Crown, Piano, MessageSquareText, Brush, School, ChevronsRight, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photos, type ClubId } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { Bunting, Divider, Star3D, palette } from "@/components/ui/Decor";

const clubs: { id: ClubId; Icon: LucideIcon; color: string; bg: string; shape: string; tilt: string }[] = [
  { id: "english", Icon: Languages, color: palette.sky, bg: "bg-sky-50", shape: "rounded-[30px_30px_30px_10px]", tilt: "hover:rotate-[-1.5deg]" },
  { id: "dance", Icon: Music2, color: palette.pink, bg: "bg-pink-100/60", shape: "rounded-[30px_10px_30px_30px]", tilt: "hover:rotate-[1.5deg]" },
  { id: "robotics", Icon: Bot, color: palette.mint, bg: "bg-mint-100/70", shape: "rounded-[10px_30px_30px_30px]", tilt: "hover:rotate-[-1.5deg]" },
  { id: "chess", Icon: Crown, color: palette.grape, bg: "bg-grape-50", shape: "rounded-[30px_30px_10px_30px]", tilt: "hover:rotate-[1.5deg]" },
  { id: "music", Icon: Piano, color: palette.orange, bg: "bg-orange-100/70", shape: "rounded-[30px_10px_30px_30px]", tilt: "hover:rotate-[1.5deg]" },
  { id: "speech", Icon: MessageSquareText, color: palette.coral, bg: "bg-coral-50", shape: "rounded-[30px_30px_30px_10px]", tilt: "hover:rotate-[-1.5deg]" },
  { id: "art", Icon: Brush, color: palette.leaf, bg: "bg-leaf-50", shape: "rounded-[30px_30px_10px_30px]", tilt: "hover:rotate-[1.5deg]" },
  { id: "school", Icon: School, color: palette.purple, bg: "bg-grape-50", shape: "rounded-[10px_30px_30px_30px]", tilt: "hover:rotate-[-1.5deg]" },
];

export function Clubs() {
  const { t } = useI18n();

  return (
    <section id="clubs" aria-labelledby="clubs-title" className="section-clip relative bg-milk">
      <Bunting className="absolute left-0 top-0 h-9 w-[50%] sm:w-[40%] lg:h-11 lg:w-[30%]" count={7} />
      <Star3D className="absolute right-[4%] top-12 hidden w-14 animate-wiggle xl:block" />

      <div className="container-site screen">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="clubs-title" eyebrow={t.clubs.eyebrow} title={t.clubs.title} subtitle={t.clubs.subtitle} tone="pink" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-display text-[0.85rem] font-extrabold text-grape shadow-soft lg:hidden">
            {t.clubs.swipe}
            <ChevronsRight className="size-4 animate-nudge" aria-hidden="true" />
          </span>
        </div>

        {/* телефон — лента со свайпом; десктоп — сетка 4×2 */}
        <ul className="swipe-row mt-5 lg:!m-0 lg:mt-7 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:!p-0 lg:pt-7 short:gap-3.5 short:pt-3">
          {clubs.map(({ id, Icon, color, bg, shape, tilt }, i) => (
            <motion.li
              key={id}
              className="w-[min(72vw,260px)] lg:w-auto"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -6% 0px" }}
              transition={{ type: "spring", stiffness: 220, damping: 20, delay: (i % 4) * 0.07 }}
            >
              <article
                className={`group relative flex h-full flex-col overflow-hidden p-2 shadow-soft ring-1 ring-grape-50 transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-lift ${bg} ${shape} ${tilt}`}
              >
                <div className={`relative aspect-[1.6] overflow-hidden short:aspect-[2] ${shape}`}>
                  <Photo
                    photo={photos.clubs[id]}
                    alt={t.clubs.items[id].title}
                    sizes="(max-width: 1024px) 72vw, 290px"
                    className="transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span aria-hidden="true" className="absolute inset-0 opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-25" style={{ background: color }} />
                </div>
                <span
                  className="relative z-10 -mt-7 ml-2 grid size-12 place-items-center rounded-[16px] text-white shadow-[0_4px_0_rgb(0_0_0/0.15)] ring-4 ring-white transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110 short:-mt-6 short:size-10"
                  style={{ background: color }}
                >
                  <Icon className="size-6 short:size-5" aria-hidden="true" />
                </span>
                <div className="px-2 pb-2 pt-1.5">
                  <h3 className="text-[1.05rem] font-extrabold leading-tight short:text-[1rem]">{t.clubs.items[id].title}</h3>
                  <p className="mt-0.5 text-[0.86rem] leading-snug text-ink-soft short:text-[0.8rem] short:leading-tight">{t.clubs.items[id].text}</p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
      <Divider fill="#FFFFFF" kind="zigzag" />
    </section>
  );
}
