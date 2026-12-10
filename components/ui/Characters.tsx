/**
 * Собственные мультяшные персонажи «Бала әлемі» (inline-SVG, без сторонних картинок):
 *  • Kunshe — талисман сайта (солнышко-малыш с ростком);
 *  • Chick, Camel, Swallow, StarKid — талисманы групп;
 *  • TeacherAvatar — нейтральные иллюстрированные аватары педагогов.
 */
import type { CSSProperties } from "react";
import { palette } from "./Decor";

type P = { className?: string; style?: CSSProperties };
const base = "pointer-events-none select-none";
const box: CSSProperties = { transformBox: "fill-box" };
const ink = palette.grape;

function Face({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g>
      <ellipse cx={cx - 11 * s} cy={cy} rx={3.6 * s} ry={4.4 * s} fill={ink} />
      <ellipse cx={cx + 11 * s} cy={cy} rx={3.6 * s} ry={4.4 * s} fill={ink} />
      <circle cx={cx - 10 * s} cy={cy - 1.6 * s} r={1.3 * s} fill="#fff" />
      <circle cx={cx + 12 * s} cy={cy - 1.6 * s} r={1.3 * s} fill="#fff" />
      <path d={`M${cx - 6 * s} ${cy + 8 * s}q${6 * s} ${6 * s} ${12 * s} 0`} fill="none" stroke={ink} strokeWidth={3 * s} strokeLinecap="round" />
      <circle cx={cx - 18 * s} cy={cy + 7 * s} r={4.5 * s} fill={palette.coral} fillOpacity=".35" />
      <circle cx={cx + 18 * s} cy={cy + 7 * s} r={4.5 * s} fill={palette.coral} fillOpacity=".35" />
    </g>
  );
}

/* ───────── Талисман сайта: Күнше ───────── */
export function Kunshe({ className = "", style, wave = true }: P & { wave?: boolean }) {
  return (
    <svg viewBox="0 0 160 170" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <ellipse cx="80" cy="162" rx="40" ry="6" fill={ink} fillOpacity=".12" />
      {/* росток */}
      <g className="animate-sway origin-bottom" style={box}>
        <path d="M80 34c0-10 0-16 2-22" stroke={palette.leaf} strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M82 16c6-10 18-12 24-8-4 8-14 12-24 8Z" fill={palette.leaf} />
        <path d="M81 20c-6-8-16-9-21-5 4 7 13 9 21 5Z" fill="#7ED957" />
      </g>
      {/* лучики-«волосы» */}
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x="76" y="24" width="8" height="16" rx="4" fill={palette.orange} transform={`rotate(${-80 + i * 20} 80 84)`} />
      ))}
      {/* ножки */}
      <rect x="58" y="132" width="14" height="26" rx="7" fill={palette.orange} />
      <rect x="88" y="132" width="14" height="26" rx="7" fill={palette.orange} />
      <ellipse cx="64" cy="158" rx="11" ry="6" fill={palette.coral} />
      <ellipse cx="96" cy="158" rx="11" ry="6" fill={palette.coral} />
      {/* левая ручка */}
      <path d="M36 96c-12 6-18 16-16 26" stroke={palette.sun} strokeWidth="12" strokeLinecap="round" fill="none" />
      {/* правая ручка — машет */}
      <g className={wave ? "animate-wiggle" : ""} style={{ ...box, transformOrigin: "0% 100%", ["--r" as string]: "0deg" }}>
        <path d="M124 92c10-6 16-16 16-30" stroke={palette.sun} strokeWidth="12" strokeLinecap="round" fill="none" />
        <circle cx="140" cy="58" r="9" fill={palette.sun} />
      </g>
      {/* тело */}
      <circle cx="80" cy="92" r="48" fill={palette.sun} />
      <path d="M44 78a40 40 0 0 1 30-32" stroke="#fff" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* животик-сердечко */}
      <path d="M80 136c-6-5-16-10-16-19 0-5 4-8 8-8 3 0 6 2 8 5 2-3 5-5 8-5 4 0 8 3 8 8 0 9-10 14-16 19Z" fill={palette.orange} fillOpacity=".55" />
      <Face cx={80} cy={88} />
    </svg>
  );
}

/* ───────── «Балапан» — цыплёнок ───────── */
export function Chick({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <ellipse cx="60" cy="112" rx="30" ry="5" fill={ink} fillOpacity=".12" />
      <path d="M50 16c2-8 8-10 12-6M60 14c4-8 12-8 14-2" stroke={palette.orange} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M48 104v6M72 104v6" stroke={palette.orange} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="60" cy="64" rx="42" ry="44" fill={palette.sun} />
      <path d="M24 60a38 38 0 0 1 24-34" stroke="#fff" strokeOpacity=".55" strokeWidth="6" strokeLinecap="round" fill="none" />
      <g className="animate-wiggle" style={{ ...box, transformOrigin: "100% 30%" }}>
        <path d="M20 70c-10-2-14 10-6 16 6 4 14 0 16-6Z" fill="#FFC21A" />
      </g>
      <g className="animate-wiggle" style={{ ...box, transformOrigin: "0% 30%", animationDelay: "-1.5s" }}>
        <path d="M100 70c10-2 14 10 6 16-6 4-14 0-16-6Z" fill="#FFC21A" />
      </g>
      <path d="M53 66l7 7 7-7Z" fill={palette.orange} stroke={palette.orange} strokeWidth="3" strokeLinejoin="round" />
      <Face cx={60} cy={56} s={0.85} />
    </svg>
  );
}

/* ───────── «Ботақан» — верблюжонок ───────── */
export function Camel({ className = "", style }: P) {
  const fur = "#E8B67A";
  const dark = "#C98E4E";
  return (
    <svg viewBox="0 0 130 120" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <ellipse cx="62" cy="113" rx="42" ry="5" fill={ink} fillOpacity=".12" />
      {/* ноги */}
      {[30, 46, 70, 86].map((x) => (
        <rect key={x} x={x} y="80" width="11" height="32" rx="5.5" fill={x === 46 || x === 86 ? dark : fur} />
      ))}
      {/* хвостик */}
      <path d="M20 74c-8 2-10 10-6 16" stroke={dark} strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* тело и горб */}
      <ellipse cx="58" cy="76" rx="40" ry="20" fill={fur} />
      <path d="M36 66c0-22 14-34 26-34s22 12 22 34Z" fill={fur} />
      <path d="M44 50c4-8 10-12 16-12" stroke="#fff" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* попона */}
      <path d="M40 62h44l-4 18H44Z" fill={palette.coral} />
      <path d="M44 72h36" stroke={palette.sun} strokeWidth="4" strokeDasharray="5 5" />
      {/* шея и голова */}
      <path d="M86 74c6-10 8-24 8-36" stroke={fur} strokeWidth="18" strokeLinecap="round" fill="none" />
      <g className="animate-bob" style={box}>
        <ellipse cx="102" cy="32" rx="20" ry="16" fill={fur} />
        <ellipse cx="116" cy="38" rx="9" ry="8" fill="#F3CFA0" />
        <circle cx="118" cy="36" r="1.6" fill={ink} />
        <path d="M86 20c-4-6-2-12 2-12 3 2 4 6 2 12Z" fill={dark} />
        <ellipse cx="98" cy="28" rx="3.4" ry="4.2" fill={ink} />
        <circle cx="99" cy="26.5" r="1.2" fill="#fff" />
        <path d="M110 44q4 3 8 0" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="94" cy="38" r="4" fill={palette.coral} fillOpacity=".35" />
        <path d="M96 16c2-6 8-6 10-2" stroke={dark} strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

/* ───────── «Қарлығаш» — ласточка ───────── */
export function Swallow({ className = "", style }: P) {
  const blue = "#2B4FC9";
  return (
    <svg viewBox="0 0 130 110" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <ellipse cx="62" cy="104" rx="30" ry="4.5" fill={ink} fillOpacity=".1" />
      {/* хвост-вилочка */}
      <path d="M24 62 4 82l20-6-6 22 18-24Z" fill={blue} />
      {/* дальнее крыло */}
      <g className="animate-wiggle" style={{ ...box, transformOrigin: "80% 90%", animationDuration: "2.6s" }}>
        <path d="M62 44C52 24 34 12 14 12c10 12 18 28 34 36Z" fill="#1E3A9C" />
      </g>
      {/* тело */}
      <path d="M22 66c4-22 22-38 46-38 22 0 38 14 38 32 0 18-18 30-40 30-20 0-38-8-44-24Z" fill={blue} />
      <path d="M40 76c10 10 30 12 46 4 10-5 16-12 18-20-16 10-44 18-64 16Z" fill="#fff" />
      <circle cx="92" cy="58" r="7" fill={palette.coral} fillOpacity=".55" />
      {/* клюв */}
      <path d="M104 48l14 4-14 5Z" fill={palette.orange} stroke={palette.orange} strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="92" cy="45" rx="4" ry="4.8" fill="#fff" />
      <ellipse cx="93" cy="46" rx="2.6" ry="3.2" fill={ink} />
      {/* ближнее крыло */}
      <g className="animate-wiggle" style={{ ...box, transformOrigin: "85% 85%", animationDuration: "2.6s", animationDelay: "-1.3s" }}>
        <path d="M70 52C64 30 50 16 30 10c4 16 10 34 26 46Z" fill="#3E66E6" />
        <path d="M62 48C56 34 48 26 38 20" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

/* ───────── «Жұлдыз» — звёздочка ───────── */
export function StarKid({ className = "", style }: P) {
  const d = "M60 10 74 42 108 45 82 68 90 102 60 84 30 102 38 68 12 45 46 42Z";
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`${base} ${className}`} style={style}>
      <ellipse cx="60" cy="114" rx="30" ry="4.5" fill={ink} fillOpacity=".12" />
      <path d={d} transform="translate(0 5)" fill="#E79A00" stroke="#E79A00" strokeWidth="12" strokeLinejoin="round" />
      <path d={d} fill={palette.sun} stroke={palette.sun} strokeWidth="12" strokeLinejoin="round" />
      <path d="M48 34 56 20" stroke="#fff" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" />
      {/* шапочка выпускника — подготовка к школе */}
      <path d="M40 22 60 12l20 10-20 10Z" fill={ink} />
      <path d="M50 27v7c6 4 14 4 20 0v-7" fill={ink} />
      <path d="M78 23v10" stroke={palette.coral} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="78" cy="35" r="3" fill={palette.coral} />
      <Face cx={60} cy={62} s={0.8} />
    </svg>
  );
}

/* ───────── Аватары педагогов (нейтральные иллюстрации) ───────── */
type AvatarLook = { bg: string; skin: string; hair: string; shirt: string; style: "bun" | "short" | "long" | "pony" | "curly" | "bob"; extra?: "glasses" | "headset" | "bow" };

export const avatarLooks: AvatarLook[] = [
  { bg: "#FFE7CC", skin: "#F2C9A0", hair: "#3B2A20", shirt: palette.grape, style: "bun", extra: "glasses" },
  { bg: "#CFEEFD", skin: "#E8B48A", hair: "#5A3A22", shirt: palette.sky, style: "bob" },
  { bg: "#DCF3CF", skin: "#F5D2B0", hair: "#2B1E16", shirt: palette.leaf, style: "long", extra: "bow" },
  { bg: "#FFE0EC", skin: "#D9A07A", hair: "#1F1712", shirt: palette.pink, style: "curly" },
  { bg: "#FFF2B8", skin: "#F0C29A", hair: "#7A4A26", shirt: palette.orange, style: "short", extra: "headset" },
  { bg: "#E7E2FB", skin: "#EDBE95", hair: "#2E211A", shirt: palette.purple, style: "pony" },
];

export function TeacherAvatar({ look, className = "" }: { look: AvatarLook; className?: string }) {
  const { bg, skin, hair, shirt, style: hs, extra } = look;
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className={`${base} ${className}`}>
      <circle cx="60" cy="60" r="60" fill={bg} />
      <circle cx="22" cy="28" r="5" fill="#fff" fillOpacity=".7" />
      <circle cx="98" cy="22" r="3" fill="#fff" fillOpacity=".7" />
      {/* волосы сзади */}
      {hs === "long" ? <path d="M30 56c0-26 14-38 30-38s30 12 30 38v40H30Z" fill={hair} /> : null}
      {hs === "curly" ? (
        <g fill={hair}>
          {[[36, 40], [48, 28], [62, 24], [76, 28], [86, 42], [88, 58], [32, 58], [34, 74], [86, 74]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="13" />
          ))}
        </g>
      ) : null}
      {hs === "pony" ? <path d="M84 40c14 4 18 22 10 36-4-10-8-18-14-22Z" fill={hair} /> : null}
      {/* плечи */}
      <path d="M18 120c2-24 20-36 42-36s40 12 42 36Z" fill={shirt} />
      <path d="M48 86l12 12 12-12" fill="#fff" fillOpacity=".9" />
      {/* шея и голова */}
      <rect x="51" y="70" width="18" height="18" rx="8" fill={skin} />
      <ellipse cx="60" cy="54" rx="24" ry="26" fill={skin} />
      <ellipse cx="36" cy="58" rx="4" ry="6" fill={skin} />
      <ellipse cx="84" cy="58" rx="4" ry="6" fill={skin} />
      {/* волосы спереди */}
      {hs === "bun" ? (
        <>
          <circle cx="60" cy="22" r="11" fill={hair} />
          <path d="M36 52c0-18 10-26 24-26s24 8 24 26c-8-8-18-12-24-14-6 4-16 8-24 14Z" fill={hair} />
        </>
      ) : null}
      {hs === "bob" ? <path d="M34 66c-4-26 8-40 26-40s30 14 26 40c-2-10-4-18-8-22-10 2-24 0-34-6-6 6-8 16-10 28Z" fill={hair} /> : null}
      {hs === "long" ? <path d="M36 52c2-16 12-24 24-24s22 8 24 24c-10-2-20-8-24-16-4 8-14 14-24 16Z" fill={hair} /> : null}
      {hs === "short" ? <path d="M36 50c0-16 10-24 24-24s24 8 24 22c-6-6-14-8-22-8-10 0-18 4-26 10Z" fill={hair} /> : null}
      {hs === "pony" ? <path d="M36 52c0-18 10-26 24-26s24 8 24 24c-10 0-22-4-28-12-4 6-12 12-20 14Z" fill={hair} /> : null}
      {hs === "curly" ? <path d="M38 46c4-12 12-18 22-18s18 6 22 18c-8-4-14-6-22-6s-14 2-22 6Z" fill={hair} /> : null}
      {/* лицо */}
      <ellipse cx="51" cy="57" rx="2.8" ry="3.4" fill={ink} />
      <ellipse cx="69" cy="57" rx="2.8" ry="3.4" fill={ink} />
      <path d="M53 67q7 6 14 0" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="45" cy="65" r="4" fill={palette.coral} fillOpacity=".3" />
      <circle cx="75" cy="65" r="4" fill={palette.coral} fillOpacity=".3" />
      {extra === "glasses" ? (
        <g fill="none" stroke={ink} strokeWidth="2">
          <circle cx="51" cy="57" r="7" />
          <circle cx="69" cy="57" r="7" />
          <path d="M58 57h4" />
        </g>
      ) : null}
      {extra === "bow" ? <path d="M74 30l10-6v14Zm0 0-10-6v14Z" fill={palette.coral} /> : null}
      {extra === "headset" ? (
        <g>
          <path d="M36 56c0-18 10-28 24-28s24 10 24 28" fill="none" stroke={ink} strokeWidth="3" />
          <rect x="31" y="52" width="8" height="14" rx="4" fill={ink} />
          <path d="M35 66c0 8 6 12 14 12" fill="none" stroke={ink} strokeWidth="2.5" />
          <circle cx="50" cy="78" r="2.6" fill={ink} />
        </g>
      ) : null}
    </svg>
  );
}
