"use client";

import { motion } from "motion/react";
import { ShieldCheck, HeartHandshake, Sofa, Sprout, Fingerprint, GraduationCap, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { Cube3D, Divider, Flower, Heart, Organic, Sparkle, Squiggle, palette } from "@/components/ui/Decor";

type ValueKey = "safety" | "care" | "comfort" | "growth" | "personal" | "school";

const values: { key: ValueKey; Icon: LucideIcon; bg: string; icon: string; shape: string }[] = [
  { key: "safety", Icon: ShieldCheck, bg: "bg-sky-50", icon: "bg-sky text-white", shape: "rounded-full" },
  { key: "care", Icon: HeartHandshake, bg: "bg-coral-50", icon: "bg-coral text-white", shape: "rounded-[14px] rotate-6" },
  { key: "comfort", Icon: Sofa, bg: "bg-sun-50", icon: "bg-sun text-grape", shape: "shape-arch" },
  { key: "growth", Icon: Sprout, bg: "bg-leaf-50", icon: "bg-leaf text-white", shape: "shape-blob" },
  { key: "personal", Icon: Fingerprint, bg: "bg-pink-100/60", icon: "bg-pink text-white", shape: "rounded-[16px_4px_16px_4px]" },
  { key: "school", Icon: GraduationCap, bg: "bg-grape-50", icon: "bg-grape text-sun", shape: "rounded-full" },
];

const cardShapes = [
  "rounded-[26px_26px_26px_10px]",
  "rounded-[26px_10px_26px_26px]",
  "rounded-[10px_26px_26px_26px]",
  "rounded-[26px_26px_10px_26px]",
  "rounded-[26px_10px_26px_26px]",
  "rounded-[26px_26px_26px_10px]",
];

export function About() {
  const { t } = useI18n();

  const stats = [
    { value: String(site.groups), label: t.about.stats.groups, cls: "bg-orange text-white" },
    { value: "07:30–18:30", label: t.about.stats.hours, cls: "bg-sky text-white" },
    { value: t.about.stats.days, label: "", cls: "bg-leaf text-white" },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="section-clip relative bg-white">
      <Flower className="absolute -right-8 top-10 hidden w-24 animate-spin-slower xl:block" color="#CFEEFD" center={palette.sky} />
      <Heart className="absolute left-[3%] top-12 hidden w-9 animate-pop [--r:-12deg] xl:block" color={palette.pink} />
      <Cube3D className="absolute right-4 top-6 w-11 animate-float [--r:8deg] lg:hidden" color={palette.sun} letter="Ә" letterColor={palette.grape} />

      <div className="container-site screen">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-16">
          {/* ── коллаж ── */}
          <Reveal className="relative order-2 mx-auto w-full max-w-[460px] lg:order-1 lg:max-w-[440px] short:max-w-[380px]">
            <div className="relative aspect-[1/0.95]">
              <Organic className="absolute -left-[8%] top-[24%] w-[54%] opacity-90" color="#FFF2B8" />
              <Squiggle className="absolute -right-[2%] top-[6%] w-[28%] animate-sway" color={palette.coral} />
              <div aria-hidden="true" className="shape-arch absolute left-[11%] top-[4%] h-[84%] w-[64%] border-[3px] border-dashed border-sky" />
              <div className="shape-arch absolute left-[6%] top-0 h-[84%] w-[64%] overflow-hidden bg-sky-50 shadow-soft ring-[5px] ring-white">
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.12 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Photo photo={photos.aboutClassroom} alt={t.about.photoAlt} sizes="(max-width: 1024px) 64vw, 300px" />
                </motion.div>
              </div>
              <div aria-hidden="true" className="absolute bottom-[2%] right-[-2%] aspect-square w-[48%] animate-spin-slower rounded-full bg-[conic-gradient(#FFD23F_0_25%,#FF5D55_0_50%,#5CBF3A_0_75%,#1AA3E8_0)]" />
              <div className="absolute bottom-[5%] right-[1%] aspect-square w-[42%] overflow-hidden rounded-full shadow-lift ring-[5px] ring-white">
                <Photo photo={photos.aboutPlay} alt={t.about.photo2Alt} sizes="220px" />
              </div>
              <div className="absolute -top-4 right-[10%] w-[22%]">
                <Cube3D className="w-full animate-float [--r:-6deg]" color={palette.sky} letter="Б" />
              </div>
              <Cube3D className="absolute bottom-[0%] left-[0%] w-[17%] animate-float [--r:10deg] [animation-delay:-2s]" color={palette.leaf} letter="Ә" />
              <Sparkle className="absolute right-[44%] top-[44%] w-6 animate-twinkle" color={palette.sun} />
            </div>
          </Reveal>

          {/* ── текст и ценности ── */}
          <div className="order-1 lg:order-2">
            <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} subtitle={t.about.text} tone="coral" />

            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 short:mt-4 short:gap-2.5">
              {values.map(({ key, Icon, bg, icon, shape }, i) => (
                <motion.li
                  key={key}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  transition={{ type: "spring", stiffness: 240, damping: 20, delay: i * 0.06 }}
                >
                  <div className={`group flex h-full flex-col gap-2 p-3.5 transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-0.6deg] sm:p-4 short:p-3 ${bg} ${cardShapes[i]}`}>
                    <span className={`grid size-10 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-110 short:size-9 ${icon} ${shape}`}>
                      <Icon className={`size-5 ${shape.includes("rotate-6") ? "-rotate-6" : ""}`} aria-hidden="true" />
                    </span>
                    <h3 className="text-[1rem] font-extrabold leading-tight short:text-[0.95rem]">{t.about.values[key].title}</h3>
                    <p className="text-[0.84rem] leading-snug text-ink-soft short:text-[0.8rem]">{t.about.values[key].text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <Reveal delay={0.15} className="mt-5 flex flex-wrap gap-2.5 short:mt-3.5">
              {stats.map(({ value, label, cls }) => (
                <span key={value} className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-soft ring-1 ring-grape-50">
                  <span className={`rounded-full px-3 py-1 font-display text-[0.95rem] font-black ${cls}`}>{value}</span>
                  {label ? <span className="text-[0.85rem] font-semibold text-ink-soft">{label}</span> : null}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
      <Divider fill="#FFFCF6" kind="wave" />
    </section>
  );
}
