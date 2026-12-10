"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { photos } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { Lightbox, type GalleryItem } from "@/components/gallery/Lightbox";
import { Confetti, Divider, Heart, Sparkle, palette } from "@/components/ui/Decor";

const plates = [palette.sun, palette.sky, palette.pink, palette.leaf, palette.orange, palette.purple, palette.coral, palette.mint];

/**
 * Карусель-«веер»: в центре — крупное фото, по бокам выглядывают соседние.
 * Стрелки, точки-индикаторы, клавиатура, свайпы (перетаскивание), открытие в увеличенном виде.
 * Десктоп: раздел целиком помещается в экран (высота сцены зависит от высоты окна).
 */
export function Gallery() {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const dragged = useRef(false);

  const items: GalleryItem[] = useMemo(
    () => photos.gallery.map((p, i) => ({ ...p, caption: t.gallery.captions[i] ?? "" })),
    [t.gallery.captions],
  );
  const n = items.length;
  const go = (d: number) => setIndex((i) => (i + d + n) % n);

  /** смещение слайда относительно текущего, по кругу: −n/2 … n/2 */
  const offsetOf = (i: number) => {
    let o = (i - index) % n;
    if (o > n / 2) o -= n;
    if (o < -n / 2) o += n;
    return o;
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-clip relative bg-milk">
      <Confetti className="absolute right-[3%] top-10 hidden w-28 animate-drift xl:block" />
      <Heart className="absolute left-[4%] top-14 hidden w-10 animate-pop [--r:-12deg] xl:block" color={palette.pink} />
      <Sparkle className="absolute right-5 top-8 w-6 animate-twinkle lg:hidden" color={palette.coral} />

      <div className="container-site screen">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} subtitle={t.gallery.subtitle} tone="mint" />
          <div className="hidden gap-2.5 lg:flex">
            <button type="button" onClick={() => go(-1)} aria-label={t.common.prev} className="grid size-12 place-items-center rounded-full bg-white text-grape shadow-soft ring-1 ring-grape-100 transition hover:-translate-x-0.5 hover:bg-grape hover:text-white">
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.common.next} className="grid size-12 place-items-center rounded-full bg-grape text-white shadow-[0_4px_0_#241868] transition hover:translate-x-0.5">
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── сцена ── */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label={t.gallery.title}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(1);
            if (e.key === "ArrowLeft") go(-1);
          }}
          className="relative mt-6 h-[clamp(230px,62vw,420px)] touch-pan-y select-none lg:mt-6 lg:h-[clamp(300px,calc(100svh-var(--header-h)-300px),520px)] short:mt-4"
        >
          {items.map((p, i) => {
            const o = offsetOf(i);
            const abs = Math.abs(o);
            if (abs > 2) return null;
            const center = o === 0;
            return (
              <motion.div
                key={p.src}
                className="absolute left-[11%] top-0 h-full w-[78%] sm:left-[18%] sm:w-[64%] lg:left-[22%] lg:w-[56%]"
                initial={false}
                animate={{
                  x: `${o * 64}%`,
                  scale: center ? 1 : abs === 1 ? 0.8 : 0.64,
                  rotate: o * 3,
                  opacity: abs === 2 ? 0.5 : 1,
                  zIndex: 10 - abs,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                drag={center ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.35}
                onDragStart={() => (dragged.current = true)}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -400) go(1);
                  else if (info.offset.x > 50 || info.velocity.x > 400) go(-1);
                  setTimeout(() => (dragged.current = false), 60);
                }}
                aria-hidden={!center}
              >
                <span aria-hidden="true" className="absolute inset-0 translate-x-2.5 translate-y-2.5 rotate-2 rounded-[34px_34px_34px_12px]" style={{ background: plates[i % plates.length] }} />
                <button
                  type="button"
                  tabIndex={center ? 0 : -1}
                  onClick={() => {
                    if (dragged.current) return;
                    if (center) setOpen(i);
                    else go(o);
                  }}
                  aria-label={center ? `${t.gallery.open}: ${p.caption}` : `${t.gallery.goTo}: ${p.caption}`}
                  className="group relative block size-full overflow-hidden rounded-[34px_34px_34px_12px] bg-grape-50 shadow-lift ring-4 ring-white"
                >
                  <Photo photo={p} alt={p.caption} sizes="(max-width: 1024px) 80vw, 700px" className="pointer-events-none transition-transform duration-700 group-hover:scale-105" />
                  {center ? (
                    <>
                      <span className="absolute bottom-3 left-3 max-w-[calc(100%-70px)] truncate rounded-full bg-white/95 px-4 py-1.5 font-display text-[0.85rem] font-extrabold text-grape shadow-soft sm:bottom-4 sm:left-4 sm:text-[0.95rem]">
                        {p.caption}
                      </span>
                      <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-sun text-grape shadow-soft transition-transform group-hover:scale-110 sm:bottom-4 sm:right-4 sm:size-11">
                        <Maximize2 className="size-5" aria-hidden="true" />
                      </span>
                    </>
                  ) : (
                    <span aria-hidden="true" className="absolute inset-0 bg-grape/15" />
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* ── индикаторы и стрелки (телефон) ── */}
        <div className="mt-5 flex items-center justify-center gap-3 short:mt-4">
          <button type="button" onClick={() => go(-1)} aria-label={t.common.prev} className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-grape shadow-soft ring-1 ring-grape-100 lg:hidden">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          {/* телефон: счётчик и полоса прогресса */}
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 sm:hidden" aria-hidden="true">
            <span className="font-display text-sm font-bold tabular-nums text-grape">
              {index + 1} {t.gallery.counter} {n}
            </span>
            <span className="block h-2 w-full max-w-[180px] overflow-hidden rounded-full bg-grape-100">
              <span className="block h-full rounded-full bg-[linear-gradient(90deg,#FFD23F,#FF9B26)] transition-[width] duration-500" style={{ width: `${((index + 1) / n) * 100}%` }} />
            </span>
          </div>
          <div className="hidden flex-wrap items-center justify-center gap-1.5 sm:flex">
            {items.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.gallery.goTo} ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="grid h-6 min-w-4 place-items-center"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-7" : "w-2.5 bg-grape-100 hover:bg-grape/40"}`}
                  style={i === index ? { background: plates[i % plates.length] } : undefined}
                />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label={t.common.next} className="grid size-11 shrink-0 place-items-center rounded-full bg-grape text-white shadow-[0_4px_0_#241868] lg:hidden">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-center font-display text-sm font-bold tabular-nums text-ink-soft max-sm:sr-only" aria-live="polite">
          {index + 1} {t.gallery.counter} {n}
        </p>

        <Lightbox items={items} index={open} onClose={() => setOpen(null)} onChange={(i) => { setOpen(i); setIndex(i); }} />
      </div>
      <Divider fill="#FFFFFF" kind="wave" />
    </section>
  );
}
