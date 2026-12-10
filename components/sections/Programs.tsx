"use client";

import { motion } from "motion/react";
import { MessageCircleHeart, Puzzle, Palette, Bike, Users, BookOpenCheck, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Balloon, Divider, Pencil, Rainbow, Sparkle, palette } from "@/components/ui/Decor";

type Key = "speech" | "logic" | "creative" | "physical" | "social" | "school";

const items: { key: Key; Icon: LucideIcon; color: string; soft: string; text: string; blob: string; card: string; deco: "dots" | "ring" | "star" }[] = [
  { key: "speech", Icon: MessageCircleHeart, color: palette.coral, soft: "#FFF0EF", text: "text-white", blob: "rounded-[60%_40%_55%_45%/50%_55%_45%_50%]", card: "rounded-[34px_34px_34px_12px]", deco: "dots" },
  { key: "logic", Icon: Puzzle, color: palette.sky, soft: "#EBF8FF", text: "text-white", blob: "rounded-[40%_60%_45%_55%/55%_45%_55%_45%]", card: "rounded-[34px_12px_34px_34px]", deco: "ring" },
  { key: "creative", Icon: Palette, color: palette.pink, soft: "#FFE0EC", text: "text-white", blob: "rounded-[55%_45%_40%_60%/45%_60%_40%_55%]", card: "rounded-[12px_34px_34px_34px]", deco: "star" },
  { key: "physical", Icon: Bike, color: palette.leaf, soft: "#F0FAEA", text: "text-white", blob: "rounded-[45%_55%_60%_40%/60%_40%_55%_45%]", card: "rounded-[34px_34px_12px_34px]", deco: "ring" },
  { key: "social", Icon: Users, color: palette.orange, soft: "#FFE7CC", text: "text-white", blob: "rounded-[60%_40%_45%_55%/40%_55%_45%_60%]", card: "rounded-[34px_12px_34px_34px]", deco: "star" },
  { key: "school", Icon: BookOpenCheck, color: palette.purple, soft: "#E7E2FB", text: "text-white", blob: "rounded-[42%_58%_55%_45%/55%_45%_58%_42%]", card: "rounded-[34px_34px_34px_12px]", deco: "dots" },
];

function Deco({ kind, color }: { kind: "dots" | "ring" | "star"; color: string }) {
  if (kind === "ring") return <span aria-hidden="true" className="absolute -right-1 -top-1 size-5 rounded-full border-[4px]" style={{ borderColor: color }} />;
  if (kind === "star") return <Sparkle className="absolute -right-2 -top-2 w-5 animate-twinkle" color={color} />;
  return (
    <span aria-hidden="true" className="absolute -right-2 top-0 flex flex-col gap-1">
      <span className="size-2 rounded-full" style={{ background: color }} />
      <span className="ml-2 size-1.5 rounded-full" style={{ background: color }} />
    </span>
  );
}

export function Programs() {
  const { t } = useI18n();

  return (
    <section id="programs" aria-labelledby="programs-title" className="section-clip relative bg-milk">
      <Rainbow className="absolute -left-10 bottom-10 hidden w-40 rotate-[18deg] opacity-80 xl:block" clouds={false} />
      <Pencil className="absolute right-[3%] top-16 hidden w-36 -rotate-[24deg] animate-sway xl:block" color={palette.coral} />
      <Balloon className="absolute right-3 top-6 w-9 animate-float lg:hidden" color={palette.sky} />

      <div className="container-site screen">
        <SectionHeading id="programs-title" eyebrow={t.programs.eyebrow} title={t.programs.title} subtitle={t.programs.subtitle} tone="grape" align="center" />

        <ul className="mx-auto mt-8 grid max-w-[1100px] gap-3.5 sm:grid-cols-2 lg:mt-9 lg:grid-cols-3 lg:gap-5 short:mt-5 short:gap-3.5">
          {items.map(({ key, Icon, color, soft, text, blob, card, deco }, i) => (
            <motion.li
              key={key}
              initial={{ opacity: 0, y: 30, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ type: "spring", stiffness: 180, damping: 18, delay: (i % 3) * 0.08 }}
            >
              <div
                className={`group relative flex h-full items-center gap-4 overflow-hidden bg-white p-4 shadow-soft ring-1 ring-grape-50 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift lg:flex-col lg:items-start lg:gap-3 lg:p-5 short:p-4 ${card}`}
              >
                {/* мягкая цветная заливка в углу */}
                <span aria-hidden="true" className="absolute -right-10 -top-10 size-32 rounded-full opacity-80 transition-transform duration-500 group-hover:scale-125" style={{ background: soft }} />
                <span aria-hidden="true" className="absolute right-5 top-4 font-display text-[2.4rem] font-black leading-none opacity-20 short:text-[2rem]" style={{ color }}>
                  0{i + 1}
                </span>

                <span className="relative shrink-0">
                  <span
                    className={`grid size-16 place-items-center shadow-[0_5px_0_rgb(0_0_0/0.12)] transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110 lg:size-[68px] short:size-14 ${blob} ${text}`}
                    style={{ background: color }}
                  >
                    <Icon className="size-8 short:size-7" strokeWidth={2.2} aria-hidden="true" />
                  </span>
                  <Deco kind={deco} color={color} />
                </span>

                <span className="relative min-w-0">
                  <h3 className="text-[1.1rem] font-extrabold leading-tight lg:text-[1.15rem] short:text-[1.05rem]">{t.programs.items[key].title}</h3>
                  <p className="mt-1 text-[0.9rem] leading-snug text-ink-soft short:text-[0.85rem]">{t.programs.items[key].text}</p>
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
      <Divider fill="#EBF8FF" kind="hills" />
    </section>
  );
}
