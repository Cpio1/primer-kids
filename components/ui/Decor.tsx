/**
 * Декоративные SVG-фигурки «Бала әлемі»: облака, радуга, звёзды, шарики, кубики, цветы, разделители.
 * Всё — лёгкий inline-SVG, aria-hidden, без перехвата кликов; анимации — только CSS (transform).
 */
import type { CSSProperties } from "react";

type P = { className?: string; style?: CSSProperties };
const base = "pointer-events-none select-none";

export const palette = {
  sun: "#FFD23F",
  sky: "#1AA3E8",
  leaf: "#5CBF3A",
  coral: "#FF5D55",
  grape: "#3A2A8F",
  orange: "#FF9B26",
  pink: "#FF7BAC",
  purple: "#8B6CF0",
  mint: "#22C3A6",
} as const;

/* ───────── Искорка ───────── */
export function Sparkle({ className = "", style, color = palette.sun }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M12 0c.9 6.2 5 10.6 12 12-7 1.4-11.1 5.8-12 12-.9-6.2-5-10.6-12-12C7 10.6 11.1 6.2 12 0Z" fill={color} />
    </svg>
  );
}

/* ───────── Пухлое облако ───────── */
export function Cloud({ className = "", style, color = "#fff", shadow = true }: P & { color?: string; shadow?: boolean }) {
  return (
    <svg viewBox="0 0 140 80" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M24 76a20 20 0 0 1-2-40 26 26 0 0 1 46-16 24 24 0 0 1 40 10 20 20 0 0 1 8 46Z" fill={color} />
      {shadow ? <path d="M30 76h86" stroke="#000" strokeOpacity=".05" strokeWidth="8" strokeLinecap="round" /> : null}
    </svg>
  );
}

/* ───────── Облачко с мордочкой ───────── */
export function CloudFace({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 140 86" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M26 82a22 22 0 0 1-4-43.6A28 28 0 0 1 72 22a26 26 0 0 1 44 16 22 22 0 0 1-2 44Z" fill="#fff" stroke="#CFEEFD" strokeWidth="3" />
      <circle cx="58" cy="56" r="4" fill={palette.grape} />
      <circle cx="84" cy="56" r="4" fill={palette.grape} />
      <path d="M64 66q7 6 14 0" fill="none" stroke={palette.grape} strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="48" cy="66" r="5" fill={palette.pink} fillOpacity=".5" />
      <circle cx="94" cy="66" r="5" fill={palette.pink} fillOpacity=".5" />
    </svg>
  );
}

/* ───────── Радуга ───────── */
export function Rainbow({ className = "", style, clouds = true }: P & { clouds?: boolean }) {
  const arcs = [palette.coral, palette.orange, palette.sun, palette.leaf, palette.sky, palette.purple];
  return (
    <svg viewBox="0 0 240 132" aria-hidden="true" className={`${base} ${className}`} style={style}>
      {arcs.map((c, i) => {
        const r = 104 - i * 13;
        return <path key={c} d={`M${120 - r} 120a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke={c} strokeWidth="13.5" />;
      })}
      {clouds ? (
        <>
          <path d="M2 128a14 14 0 0 1 14-16 18 18 0 0 1 32-4 13 13 0 0 1 14 20Z" fill="#fff" />
          <path d="M178 128a14 14 0 0 1 14-16 18 18 0 0 1 32-4 13 13 0 0 1 14 20Z" fill="#fff" />
        </>
      ) : null}
    </svg>
  );
}

/* ───────── Солнышко с лучами ───────── */
export function SunBurst({ className = "", style, face = false }: P & { face?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <g className="origin-center animate-spin-slower" style={{ transformBox: "fill-box" }}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="56" y="2" width="8" height="20" rx="4" fill={palette.sun} transform={`rotate(${i * 30} 60 60)`} />
        ))}
      </g>
      <circle cx="60" cy="60" r="34" fill={palette.sun} />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="4" strokeDasharray="30 200" transform="rotate(-150 60 60)" />
      {face ? (
        <>
          <circle cx="49" cy="56" r="4" fill={palette.grape} />
          <circle cx="71" cy="56" r="4" fill={palette.grape} />
          <path d="M50 68q10 9 20 0" fill="none" stroke={palette.grape} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="42" cy="66" r="4" fill={palette.coral} fillOpacity=".35" />
          <circle cx="78" cy="66" r="4" fill={palette.coral} fillOpacity=".35" />
        </>
      ) : null}
    </svg>
  );
}

/* ───────── Воздушный шарик ───────── */
export function Balloon({ className = "", style, color = palette.coral }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 60 120" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M30 70c4 10-6 16 0 26s-4 16 2 24" fill="none" stroke="#5c5876" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M30 4C14 4 4 17 4 32c0 18 14 33 26 38 12-5 26-20 26-38C56 17 46 4 30 4Z" fill={color} />
      <path d="M26 70h8l-4 6Z" fill={color} />
      <ellipse cx="20" cy="22" rx="5" ry="9" fill="#fff" fillOpacity=".45" transform="rotate(-20 20 22)" />
    </svg>
  );
}

/* ───────── Объёмная звезда с мордочкой ───────── */
const starD = "M50 8 62 36 92 38 69 58 76 88 50 72 24 88 31 58 8 38 38 36Z";
export function Star3D({ className = "", style, color = palette.sun, shade = "#E7B000", face = true }: P & { color?: string; shade?: string; face?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d={starD} transform="translate(0 6)" fill={shade} stroke={shade} strokeWidth="10" strokeLinejoin="round" />
      <path d={starD} fill={color} stroke={color} strokeWidth="10" strokeLinejoin="round" />
      <path d="M40 30 48 18" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
      {face ? (
        <>
          <circle cx="40" cy="52" r="3.4" fill={palette.grape} />
          <circle cx="60" cy="52" r="3.4" fill={palette.grape} />
          <path d="M43 62q7 6 14 0" fill="none" stroke={palette.grape} strokeWidth="3" strokeLinecap="round" />
        </>
      ) : null}
    </svg>
  );
}

/* ───────── Мягкая звезда ───────── */
export function SoftStar({ className = "", style, color = palette.sun }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M50 12 61 37 88 39 67 57 74 84 50 69 26 84 33 57 12 39 39 37Z" fill={color} stroke={color} strokeWidth="14" strokeLinejoin="round" />
    </svg>
  );
}

/* ───────── Кубик с буквой ───────── */
export function Cube3D({ className = "", style, color = palette.coral, letter, letterColor = "#fff" }: P & { color?: string; letter?: string; letterColor?: string }) {
  return (
    <svg viewBox="0 0 64 66" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <ellipse cx="32" cy="62" rx="22" ry="3.5" fill={palette.grape} fillOpacity=".12" />
      <g strokeLinejoin="round" strokeWidth="4">
        <path d="M32 4 58 17v30L32 60 6 47V17Z" fill={color} stroke={color} />
        <path d="M32 4 58 17 32 30 6 17Z" fill="#fff" fillOpacity=".5" />
        <path d="M32 30 58 17v30L32 60Z" fill="#000" fillOpacity=".16" />
      </g>
      {letter ? (
        <g transform="matrix(1 0.5 0 1 6 17)">
          <text x="13" y="22" textAnchor="middle" style={{ fontFamily: "var(--font-display)" }} fontWeight="900" fontSize="17" fill={letterColor}>
            {letter}
          </text>
        </g>
      ) : null}
    </svg>
  );
}

/* ───────── Сердечко ───────── */
export function Heart({ className = "", style, color = palette.coral }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 90" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M50 84C34 72 6 54 6 30 6 14 18 4 31 4c9 0 15 5 19 12 4-7 10-12 19-12 13 0 25 10 25 26 0 24-28 42-44 54Z" fill={color} />
      <path d="M22 22c-3 4-4 9-3 14" stroke="#fff" strokeOpacity=".6" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ───────── Цветок ───────── */
export function Flower({ className = "", style, color = palette.pink, center = palette.sun }: P & { color?: string; center?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`} style={style}>
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="50" cy="27" rx="15" ry="22" fill={color} transform={`rotate(${a} 50 50)`} />
      ))}
      <circle cx="50" cy="50" r="15" fill={center} />
    </svg>
  );
}

/* ───────── Кольцо ───────── */
export function Ring({ className = "", style, color = palette.sky }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="14" />
    </svg>
  );
}

/* ───────── Волнистая «змейка» ───────── */
export function Squiggle({ className = "", style, color = palette.leaf }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 120 30" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M6 15c9-12 18-12 27 0s18 12 27 0 18-12 27 0 18 12 27 0" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

/* ───────── Органическое пятно ───────── */
const organic = [
  "M60 6c22 0 46 12 50 36 4 22-10 34-6 52 4 20-18 32-40 26-18-5-28-20-46-24C2 92-4 70 6 52 14 36 10 24 22 14 32 8 46 6 60 6Z",
  "M30 10c16-8 30 6 48 4 20-2 34 10 32 30-2 16-14 22-12 40 2 22-22 32-42 24-14-6-18-18-34-24C6 78 2 60 8 44c6-14 8-28 22-34Z",
];
export function Organic({ className = "", style, color = palette.sun, variant = 0 }: P & { color?: string; variant?: 0 | 1 }) {
  return (
    <svg viewBox="0 0 120 128" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d={organic[variant]} fill={color} />
    </svg>
  );
}

/* ───────── Месяц (для тёмного фона) ───────── */
export function Moon({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M62 6a44 44 0 1 0 32 64A36 36 0 0 1 62 6Z" fill={palette.sun} />
      <circle cx="40" cy="56" r="3.6" fill={palette.grape} />
      <path d="M44 68q6 4 12-1" fill="none" stroke={palette.grape} strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="66" r="4.5" fill={palette.coral} fillOpacity=".35" />
    </svg>
  );
}

/* ───────── Гирлянда флажков ───────── */
export function Bunting({ className = "", style, count = 9 }: P & { count?: number }) {
  const colors = [palette.coral, palette.sun, palette.sky, palette.leaf, palette.purple, palette.orange];
  const w = 1000;
  const step = w / count;
  return (
    <svg viewBox={`0 0 ${w} 90`} preserveAspectRatio="none" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d={`M0 6Q${w / 2} 60 ${w} 6`} fill="none" stroke="#5c5876" strokeOpacity=".45" strokeWidth="2.5" />
      {Array.from({ length: count }, (_, i) => {
        const x = step * i + step / 2;
        const t = x / w;
        const y = 6 + 4 * t * (1 - t) * 27;
        return <path key={i} d={`M${x - step * 0.36} ${y}L${x + step * 0.36} ${y}L${x} ${y + 42}Z`} fill={colors[i % colors.length]} />;
      })}
    </svg>
  );
}

/* ───────── Карандаш ───────── */
export function Pencil({ className = "", style, color = palette.sky }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 160 32" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <rect x="18" y="4" width="112" height="24" rx="3" fill={color} />
      <rect x="18" y="4" width="112" height="8" fill="#fff" fillOpacity=".25" />
      <rect x="18" y="20" width="112" height="8" fill="#000" fillOpacity=".1" />
      <path d="M130 4h6l22 12-22 12h-6Z" fill="#F6D7A7" />
      <path d="M150 12l8 4-8 4Z" fill={color} />
      <rect x="10" y="4" width="10" height="24" fill="#C9CBD6" />
      <rect x="2" y="4" width="10" height="24" rx="4" fill="#FF9FB8" />
    </svg>
  );
}

/* ───────── Конфетти ───────── */
export function Confetti({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <circle cx="14" cy="18" r="7" fill={palette.coral} />
      <rect x="44" y="6" width="14" height="14" rx="3" fill={palette.sky} transform="rotate(20 51 13)" />
      <path d="M86 8l12 20H74Z" fill={palette.sun} strokeLinejoin="round" stroke={palette.sun} strokeWidth="3" />
      <path d="M12 60c6-8 12-8 18 0s12 8 18 0" fill="none" stroke={palette.leaf} strokeWidth="5" strokeLinecap="round" />
      <circle cx="74" cy="56" r="5" fill={palette.purple} />
      <rect x="96" y="54" width="18" height="7" rx="3.5" fill={palette.pink} transform="rotate(-30 105 57)" />
      <circle cx="56" cy="82" r="4" fill={palette.orange} />
    </svg>
  );
}

/* ───────── Фрукты и овощи ───────── */
export function AppleArt({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M33 14c1-5 4-8 9-9-1 5-4 8-9 9Z" fill={palette.leaf} />
      <path d="M32 18c-2-5-1-9 1-12" stroke="#6b4b2a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M32 19c-4-3-12-4-17 1-6 6-5 18 0 27 4 7 9 12 13 10 2-1 3-1 4-1s2 0 4 1c4 2 9-3 13-10 5-9 6-21 0-27-5-5-13-4-17-1Z" fill={palette.coral} />
      <path d="M20 26c-3 3-3 8-2 12" stroke="#fff" strokeOpacity=".55" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}
export function CarrotArt({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M44 14c3-6 8-8 12-8-1 5-4 9-10 10M44 14c-1-6 1-11 5-13 1 5 0 10-3 13M44 14c5-1 10 1 13 5-5 1-10 0-13-3" fill={palette.leaf} />
      <path d="M45 17c3 3 3 8 0 11L14 58c-3 2-7-2-5-5l28-34c2-3 6-4 8-2Z" fill={palette.orange} />
      <path d="M26 33l5 4M20 41l4 3M33 25l4 3" stroke="#d96a05" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
export function Citrus({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <circle cx="50" cy="50" r="46" fill={palette.orange} />
      <circle cx="50" cy="50" r="38" fill="#FFF4D6" />
      <circle cx="50" cy="50" r="34" fill="#FFB347" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d="M50 50 50 18" stroke="#FFF4D6" strokeWidth="4" strokeLinecap="round" transform={`rotate(${i * 45} 50 50)`} />
      ))}
    </svg>
  );
}
export function LeafArt({ className = "", style, color = palette.leaf }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <path d="M8 56C8 26 26 8 58 6c0 30-18 50-50 50Z" fill={color} />
      <path d="M10 54 46 18" stroke="#fff" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ───────── Разделители разделов ─────────
 * fill — цвет СЛЕДУЮЩЕГО раздела. Ставятся абсолютно у нижнего края раздела, высоту раздела не увеличивают. */
export type DividerKind = "wave" | "clouds" | "scallop" | "hills" | "zigzag";

export function Divider({ fill, kind = "wave", className = "" }: { fill: string; kind?: DividerKind; className?: string }) {
  let d = "";
  if (kind === "wave") d = "M0 50C150 10 300 10 450 45S750 90 900 50s200-40 300-10V100H0Z";
  if (kind === "hills") d = "M0 70C120 20 240 20 340 60s180 30 260-10 200-50 320 0 200 40 280 10V100H0Z";
  if (kind === "clouds") {
    d = "M0 100V70";
    const n = 14;
    const w = 1200 / n;
    for (let i = 0; i < n; i++) d += `a${w / 2} ${i % 2 ? 26 : 38} 0 0 1 ${w} 0`;
    d += "V100Z";
  }
  if (kind === "scallop") {
    d = "M0 100V64";
    const n = 24;
    const w = 1200 / n;
    for (let i = 0; i < n; i++) d += `a${w / 2} ${w / 2} 0 0 1 ${w} 0`;
    d += "V100Z";
  }
  if (kind === "zigzag") {
    d = "M0 100V60";
    const n = 30;
    const w = 1200 / n;
    for (let i = 0; i < n; i++) d += `l${w / 2} -26l${w / 2} 26`;
    d += "V100Z";
  }
  return (
    <svg
      viewBox="0 0 1200 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`${base} absolute inset-x-0 -bottom-px z-[1] block h-[30px] w-full sm:h-[44px] lg:h-[40px] ${className}`}
    >
      <path d={d} fill={fill} />
    </svg>
  );
}
