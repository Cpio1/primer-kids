"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useBodyLock } from "@/lib/hooks";
import { asset } from "@/lib/asset";
import type { Photo } from "@/lib/images";

export type GalleryItem = Photo & { caption: string };

/** Просмотр фото в увеличенном размере: стрелки, клавиатура, свайпы, Escape, клик по фону. */
export function Lightbox({
  items,
  index,
  onClose,
  onChange,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const { t } = useI18n();
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dir, setDir] = useState(0);
  useBodyLock(open);

  const go = (d: 1 | -1) => {
    if (index === null) return;
    setDir(d);
    onChange((index + d + items.length) % items.length);
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => prev?.focus?.({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && item ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.gallery.viewer}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#160f3a]/92 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="absolute right-3 top-[max(12px,env(safe-area-inset-top))] z-10 grid size-12 place-items-center rounded-full bg-white/12 text-white transition hover:bg-white/25"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
          <p className="pointer-events-none absolute left-1/2 top-[max(18px,env(safe-area-inset-top))] -translate-x-1/2 rounded-full bg-white/12 px-4 py-1.5 font-display text-sm font-bold tabular-nums text-white">
            {index + 1} {t.gallery.counter} {items.length}
          </p>

          <AnimatePresence initial={false} mode="popLayout" custom={dir}>
            <motion.figure
              key={item.src}
              initial={{ opacity: 0, x: dir * 80, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: dir * -80, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) go(1);
                else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
              }}
              onClick={(e) => e.target === e.currentTarget && onClose()}
              className="m-0 flex w-full touch-pan-y flex-col items-center px-3 [--lb-h:66svh] sm:px-20 sm:[--lb-h:76svh]"
            >
              <Image
                src={asset(item.src)}
                width={item.w}
                height={item.h}
                alt={item.caption}
                sizes="92vw"
                draggable={false}
                style={{ width: `min(100%, calc(var(--lb-h) * ${item.w / item.h}))`, height: "auto" }}
                className="mx-auto select-none rounded-[20px] object-contain shadow-[0_20px_60px_rgb(0_0_0/0.45)] ring-4 ring-white/90 sm:rounded-[28px]"
              />
              <figcaption className="mt-4 rounded-full bg-sun px-4 py-1.5 text-center font-display text-sm font-bold text-grape sm:text-base">{item.caption}</figcaption>
            </motion.figure>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t.common.prev}
            className="absolute bottom-[max(20px,env(safe-area-inset-bottom))] left-[calc(50%-64px)] grid size-12 place-items-center rounded-full bg-white/12 text-white transition hover:bg-white/25 sm:bottom-auto sm:left-4 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t.common.next}
            className="absolute bottom-[max(20px,env(safe-area-inset-bottom))] right-[calc(50%-64px)] grid size-12 place-items-center rounded-full bg-white/12 text-white transition hover:bg-white/25 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2"
          >
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
