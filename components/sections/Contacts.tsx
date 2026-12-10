"use client";

import type { ComponentType } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Clock3, MapPinned, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Kunshe } from "@/components/ui/Characters";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Bunting, Cloud, Sparkle, palette } from "@/components/ui/Decor";
import { useDemo, type DemoChannel } from "@/components/layout/DemoModal";

type Icon = ComponentType<{ className?: string }>;

/** Иллюстрированная заглушка карты (вместо встраиваемого виджета 2ГИС до получения адреса) */
function MapArt() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="400" height="300" fill="#EAF6E4" />
      <path d="M-10 230C60 200 120 250 190 220S320 170 410 200V310H-10Z" fill="#BDE6FA" />
      <path d="M-10 236C60 206 120 256 190 226S320 176 410 206" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="3" strokeDasharray="10 10" />
      <ellipse cx="320" cy="70" rx="58" ry="40" fill="#CDEFB8" />
      {[[300, 60], [330, 78], [345, 55], [310, 88]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#8ED16B" />
      ))}
      <g stroke="#fff" strokeLinecap="round">
        <path d="M-10 120H410" strokeWidth="22" />
        <path d="M150 -10V310" strokeWidth="18" />
        <path d="M-10 40L260 190" strokeWidth="12" />
        <path d="M250 -10V200" strokeWidth="10" />
      </g>
      <g stroke="#FFD23F" strokeLinecap="round" strokeDasharray="12 12" strokeWidth="2.5">
        <path d="M-10 120H410" />
        <path d="M150 -10V310" />
      </g>
      {[[30, 60, 60, 40], [40, 150, 80, 50], [190, 140, 46, 40], [280, 140, 70, 46], [190, 20, 46, 70], [70, 200, 50, 30]].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="8" fill={["#FFE7CC", "#E7E2FB", "#FFE0EC", "#CFEEFD", "#FFF2B8", "#FFD9D6"][i]} />
      ))}
    </svg>
  );
}

export function Contacts() {
  const { t } = useI18n();
  const demo = useDemo();

  const rows: { Icon: Icon; label: string; value: string; tone: string; channel?: DemoChannel }[] = [
    { Icon: MapPin, label: t.contacts.rows.address, value: t.contacts.placeholder, tone: "bg-coral text-white", channel: "map" },
    { Icon: Phone, label: t.contacts.rows.phone, value: t.contacts.placeholder, tone: "bg-sky text-white", channel: "phone" },
    { Icon: WhatsAppIcon, label: t.contacts.rows.whatsapp, value: t.contacts.placeholder, tone: "bg-whatsapp-700 text-white", channel: "whatsapp" },
    { Icon: InstagramIcon, label: t.contacts.rows.instagram, value: t.contacts.placeholder, tone: "bg-pink text-white", channel: "instagram" },
    { Icon: Clock3, label: t.contacts.rows.hours, value: t.contacts.hoursValue, tone: "bg-sun text-grape" },
  ];

  const buttons: { channel: DemoChannel; label: string; Icon: Icon; cls: string }[] = [
    { channel: "whatsapp", label: t.contacts.buttons.whatsapp, Icon: WhatsAppIcon, cls: "bg-[linear-gradient(140deg,#43E58A,#1FB85A_48%,#128C4A)] text-white shadow-[0_5px_0_#0b5c30]" },
    { channel: "phone", label: t.contacts.buttons.phone, Icon: Phone, cls: "bg-[linear-gradient(140deg,#5CC8F5,#1AA3E8_50%,#0B6FA3)] text-white shadow-[0_5px_0_#0a5a85]" },
    { channel: "instagram", label: t.contacts.buttons.instagram, Icon: InstagramIcon, cls: "bg-[linear-gradient(45deg,#FEDA75,#FA7E1E_22%,#D62976_52%,#962FBF_78%,#4F5BD5)] text-white shadow-[0_5px_0_#7a1f6b]" },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="section-clip relative bg-white">
      <Bunting className="absolute right-0 top-0 h-9 w-[52%] sm:w-[40%] lg:h-11 lg:w-[32%]" count={7} />

      <div className="container-site screen">
        <div className="grid gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
          <div>
            <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} subtitle={t.contacts.subtitle} tone="leaf" />

            <ul className="mt-6 grid gap-2 sm:grid-cols-2 short:mt-4">
              {rows.map(({ Icon, label, value, tone, channel }, i) => {
                const inner = (
                  <>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-[14px] ${tone}`}>
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0 text-left">
                      <span className="block font-display text-[0.78rem] font-extrabold uppercase tracking-wide text-ink-soft">{label}</span>
                      <span className={`block text-[0.92rem] font-semibold leading-snug ${channel ? "text-grape/70 italic" : "text-ink"}`}>{value}</span>
                    </span>
                  </>
                );
                return (
                  <motion.li
                    key={label}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className={i === 4 ? "sm:col-span-2" : ""}
                  >
                    {channel ? (
                      <button type="button" onClick={() => demo(channel)} className="flex w-full items-center gap-3 rounded-[20px] bg-milk p-2.5 ring-1 ring-grape-50 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-soft">
                        {inner}
                      </button>
                    ) : (
                      <div className="flex items-center gap-3 rounded-[20px] bg-milk p-2.5 ring-1 ring-grape-50">{inner}</div>
                    )}
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-5 grid gap-3 sm:grid-cols-3 short:mt-4">
              {buttons.map(({ channel, label, Icon, cls }, i) => (
                <motion.button
                  key={channel}
                  type="button"
                  onClick={() => demo(channel)}
                  initial={{ opacity: 0, y: 16, scale: 0.94 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 + i * 0.07 }}
                  className={`group relative flex min-h-[58px] items-center gap-2.5 overflow-hidden rounded-[22px_32px_26px_32px] py-1.5 pl-1.5 pr-3 text-left font-display text-[0.95rem] font-extrabold leading-tight transition-transform hover:-translate-y-1 active:translate-y-[3px] ${cls}`}
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -left-6 -top-8 h-16 w-24 rotate-[-20deg] rounded-full bg-white/25 blur-md transition-transform duration-500 group-hover:translate-x-24" />
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full bg-white/25 transition-transform group-hover:-rotate-12">
                    <Icon className="size-6" />
                  </span>
                  <span className="relative">{label}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* ── место для карты 2ГИС ── */}
          <Reveal delay={0.1} className="relative">
            <div className="relative h-[300px] overflow-hidden rounded-[40px_40px_40px_14px] shadow-lift ring-[6px] ring-white sm:h-[360px] lg:h-[min(440px,calc(100svh-var(--header-h)-160px))]">
              <MapArt />
              <div className="absolute left-[8%] top-[6%] animate-cloud">
                <Cloud className="w-20 opacity-90" />
              </div>
              {/* метка */}
              <motion.div
                className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2"
                initial={{ y: -60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.3 }}
              >
                <div className="relative animate-bob">
                  <MapPinned className="size-16 fill-coral text-white drop-shadow-[0_6px_0_rgb(0_0_0/0.15)]" strokeWidth={1.6} aria-hidden="true" />
                  <span className="absolute left-1/2 top-[30%] size-3 -translate-x-1/2 animate-ping rounded-full bg-white" />
                </div>
              </motion.div>
              <Kunshe className="absolute bottom-3 right-3 w-20 animate-float sm:w-24" />
              <Sparkle className="absolute right-[30%] top-[14%] w-5 animate-twinkle" color={palette.sun} />

              <div className="absolute inset-x-3 bottom-3 mr-24 rounded-[22px] bg-white/95 p-3.5 shadow-soft backdrop-blur sm:inset-x-4 sm:bottom-4 sm:mr-28">
                <p className="font-display text-[1rem] font-black leading-tight text-grape">{t.contacts.mapTitle}</p>
                <p className="mt-0.5 text-[0.84rem] leading-snug text-ink-soft">{t.contacts.mapText}</p>
                <button
                  type="button"
                  onClick={() => demo("map")}
                  className="mt-2 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-sun px-4 font-display text-[0.88rem] font-extrabold text-grape shadow-[0_3px_0_#d9a400] transition-transform hover:-translate-y-0.5"
                >
                  {t.contacts.buttons.map}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
