"use client";

import { motion } from "motion/react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeacherAvatar, avatarLooks } from "@/components/ui/Characters";
import { Divider, Flower, Sparkle, palette } from "@/components/ui/Decor";

type RoleKey = "head" | "methodist" | "teacher" | "speech" | "english" | "dance";

const roles: { key: RoleKey; chip: string; frame: string }[] = [
  { key: "head", chip: "bg-grape text-sun", frame: "rounded-[50%_50%_50%_18%]" },
  { key: "methodist", chip: "bg-sky text-white", frame: "rounded-[50%_18%_50%_50%]" },
  { key: "teacher", chip: "bg-leaf text-white", frame: "rounded-[18%_50%_50%_50%]" },
  { key: "speech", chip: "bg-pink text-white", frame: "rounded-[50%_50%_18%_50%]" },
  { key: "english", chip: "bg-orange text-white", frame: "rounded-[50%_18%_50%_50%]" },
  { key: "dance", chip: "bg-[#8B6CF0] text-white", frame: "rounded-[50%_50%_50%_18%]" },
];

export function Teachers() {
  const { t } = useI18n();

  return (
    <section id="teachers" aria-labelledby="teachers-title" className="section-clip relative bg-white">
      <Flower className="absolute -left-6 bottom-16 hidden w-20 animate-spin-slower xl:block" color={palette.sun} center={palette.coral} />
      <Sparkle className="absolute right-[6%] top-16 hidden w-7 animate-twinkle xl:block" color={palette.sky} />
      <Sparkle className="absolute right-5 top-8 w-5 animate-twinkle lg:hidden" color={palette.sun} />

      <div className="container-site screen">
        <SectionHeading id="teachers-title" eyebrow={t.teachers.eyebrow} title={t.teachers.title} subtitle={t.teachers.subtitle} tone="sky" align="center" />

        <ul className="mx-auto mt-7 grid max-w-[1120px] gap-3.5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3 lg:gap-5 short:mt-5 short:gap-3.5">
          {roles.map(({ key, chip, frame }, i) => (
            <motion.li
              key={key}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <article className="group relative flex h-full items-center gap-4 rounded-[30px] bg-milk p-3.5 ring-1 ring-grape-50 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lift short:p-3">
                <span className="absolute right-3 top-3 rounded-full border border-dashed border-grape-100 px-2 py-0.5 font-display text-[0.66rem] font-extrabold uppercase tracking-wide text-ink-soft">
                  {t.teachers.demo}
                </span>
                <div className={`relative size-[92px] shrink-0 overflow-hidden ring-4 ring-white transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105 lg:size-[100px] short:size-[84px] ${frame}`}>
                  <TeacherAvatar look={avatarLooks[i]} className="size-full" />
                </div>
                <div className="min-w-0 pt-4">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 font-display text-[0.78rem] font-black leading-snug ${chip}`}>{t.teachers.roles[key].role}</span>
                  <h3 className="mt-1.5 text-[1.05rem] font-extrabold leading-tight text-grape/80">{t.teachers.name}</h3>
                  <p className="mt-0.5 text-[0.82rem] leading-snug text-ink-soft">{t.teachers.roles[key].text}</p>
                  <p className="mt-1 font-display text-[0.74rem] font-bold text-grape/50">{t.teachers.exp}</p>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>

      </div>
      <Divider fill="#FFFCF6" kind="clouds" />
    </section>
  );
}
