"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { Clock3, FileText } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "@/components/ui/Reveal";
import { Divider, Sparkle, Star3D, palette } from "@/components/ui/Decor";

const box: CSSProperties = { transformBox: "fill-box", transformOrigin: "center" };

/** Большая папка с выглядывающими листами (иллюстрация) */
function BigFolder({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 170" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <ellipse cx="110" cy="164" rx="86" ry="6" fill={palette.grape} fillOpacity=".12" />
      <path d="M14 30a14 14 0 0 1 14-14h50l14 14h100a14 14 0 0 1 14 14v100a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14Z" fill={palette.grape} />
      <g className="animate-bob" style={{ ...box, animationDelay: "-1s" }}>
        <rect x="38" y="20" width="96" height="110" rx="10" fill="#fff" transform="rotate(-8 86 75)" />
        <rect x="52" y="40" width="54" height="7" rx="3.5" fill="#CFEEFD" transform="rotate(-8 86 75)" />
        <rect x="52" y="56" width="66" height="7" rx="3.5" fill="#E7E2FB" transform="rotate(-8 86 75)" />
      </g>
      <g className="animate-bob" style={{ ...box, animationDelay: "-2.6s" }}>
        <rect x="92" y="14" width="92" height="110" rx="10" fill={palette.sun} transform="rotate(7 138 70)" />
        <rect x="106" y="34" width="50" height="7" rx="3.5" fill="#fff" fillOpacity=".8" transform="rotate(7 138 70)" />
        <rect x="106" y="50" width="62" height="7" rx="3.5" fill="#fff" fillOpacity=".8" transform="rotate(7 138 70)" />
        <circle cx="160" cy="96" r="12" fill={palette.leaf} transform="rotate(7 138 70)" />
        <path d="m154 96 4.5 4.5L167 91" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" transform="rotate(7 138 70)" />
      </g>
      <path d="M8 72a14 14 0 0 1 14-14h176a14 14 0 0 1 14 14l-8 72a14 14 0 0 1-14 14H30a14 14 0 0 1-14-14Z" fill={palette.sky} />
      <path d="M22 72h176" stroke="#fff" strokeOpacity=".35" strokeWidth="5" strokeLinecap="round" />
      <g className="animate-wiggle" style={box}>
        <path d="M110 84l6.5 13 14.5 2-10.5 10 2.5 14.5-13-7-13 7 2.5-14.5L89 99l14.5-2Z" fill={palette.sun} stroke={palette.sun} strokeWidth="5" strokeLinejoin="round" />
      </g>
      <rect x="64" y="134" width="92" height="9" rx="4.5" fill="#fff" fillOpacity=".35" />
    </svg>
  );
}

function PaperPlane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 80" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <path d="M6 70c20-4 34-14 48-28" fill="none" stroke={palette.sky} strokeOpacity=".55" strokeWidth="3" strokeDasharray="6 8" strokeLinecap="round" />
      <path d="M62 34 134 6 104 70 88 50Z" fill="#fff" stroke={palette.sky} strokeWidth="3" strokeLinejoin="round" />
      <path d="M88 50 134 6 76 44Z" fill={palette.sky} fillOpacity=".25" />
      <path d="M88 50l-2 18 18-12" fill={palette.sky} />
    </svg>
  );
}

function Paperclip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 100" aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <path d="M28 30v44a10 10 0 0 1-20 0V20a14 14 0 0 1 28 0v52" fill="none" stroke={palette.coral} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function Documents() {
  const { t } = useI18n();

  return (
    <section id="documents" aria-labelledby="documents-title" className="section-clip relative bg-milk">
      <PaperPlane className="absolute left-[4%] top-14 hidden w-32 animate-float xl:block" />
      <Star3D className="absolute right-[6%] bottom-20 hidden w-14 animate-wiggle xl:block" />

      <div className="container-site screen">
        <div className="mx-auto grid max-w-[1000px] items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          {/* иллюстрация */}
          <Reveal effect="pop" className="relative mx-auto w-full max-w-[340px] lg:max-w-[400px]">
            <div aria-hidden="true" className="absolute inset-[6%] animate-morph bg-sky-100" />
            <BigFolder className="relative w-full animate-float-slow" />
            <Paperclip className="absolute -right-1 top-[4%] w-7 rotate-[18deg] animate-sway" />
            <Sparkle className="absolute left-[6%] top-[6%] w-6 animate-twinkle" color={palette.sun} />
            <Sparkle className="absolute bottom-[14%] right-[2%] w-5 animate-twinkle [animation-delay:1.3s]" color={palette.coral} />
          </Reveal>

          {/* карточка */}
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[36px_36px_36px_12px] bg-white p-6 shadow-soft ring-1 ring-grape-50 sm:p-8">
              <span aria-hidden="true" className="dots-bg absolute -right-10 -top-10 size-44 rounded-full opacity-70" />
              <span className="eyebrow relative bg-grape-50 text-grape">
                <span className="grid size-6 place-items-center rounded-full bg-grape">
                  <FileText className="size-3.5 text-sun" aria-hidden="true" />
                </span>
                {t.documents.eyebrow}
              </span>
              <h2 id="documents-title" className="h-section relative mt-3">
                {t.documents.title}
              </h2>
              <p className="text-lead relative mt-3">{t.documents.text}</p>
              <motion.span
                className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-sun px-4 py-2 font-display text-[0.95rem] font-black text-grape shadow-[0_4px_0_#d9a400]"
                initial={{ rotate: -6, scale: 0.8, opacity: 0 }}
                whileInView={{ rotate: -2, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.3 }}
              >
                <Clock3 className="size-4 animate-spin-slower" aria-hidden="true" />
                {t.documents.status}
              </motion.span>
            </div>
          </Reveal>
        </div>
      </div>
      <Divider fill="#FFFFFF" kind="hills" />
    </section>
  );
}
