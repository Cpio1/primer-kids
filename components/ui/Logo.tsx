/**
 * Текстовый логотип «Бала әлемі»: солнышко-значок + разноцветная надпись.
 * Собственное оформление, без чужого брендинга.
 */
import { palette } from "./Decor";

const letters = [palette.coral, palette.orange, palette.leaf, palette.sky];

export function Logo({ className = "", light = false, sub }: { className?: string; light?: boolean; sub?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 min-[360px]:gap-2 ${className}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-8 shrink-0 min-[360px]:size-10 lg:size-11">
        <g>
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x="22" y="1" width="4" height="9" rx="2" fill={palette.orange} transform={`rotate(${i * 36} 24 24)`} />
          ))}
        </g>
        <circle cx="24" cy="24" r="14" fill={palette.sun} />
        <circle cx="19.5" cy="22.5" r="1.8" fill={palette.grape} />
        <circle cx="28.5" cy="22.5" r="1.8" fill={palette.grape} />
        <path d="M19.5 28q4.5 4 9 0" fill="none" stroke={palette.grape} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[1.08rem] font-black min-[360px]:text-[1.32rem] tracking-[-0.01em] lg:text-[1.42rem]">
          {[..."Бала"].map((ch, i) => (
            <span key={i} style={{ color: letters[i] }}>
              {ch}
            </span>
          ))}{" "}
          <span className={light ? "text-white" : "text-grape"}>әлемі</span>
        </span>
        {sub ? (
          <span className={`mt-1 font-display text-[0.62rem] font-extrabold uppercase tracking-[0.12em] ${light ? "text-white/70" : "text-ink-soft"}`}>
            {sub}
          </span>
        ) : null}
      </span>
    </span>
  );
}
