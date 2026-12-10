"use client";

import { motion } from "motion/react";
import { Sparkle } from "./Decor";

export type Tone = "sun" | "sky" | "leaf" | "coral" | "grape" | "pink" | "orange" | "mint";

const toneCls: Record<Tone, { soft: string; dot: string; star: string }> = {
  sun: { soft: "bg-sun-50", dot: "bg-sun", star: "#3A2A8F" },
  sky: { soft: "bg-sky-50", dot: "bg-sky", star: "#fff" },
  leaf: { soft: "bg-leaf-50", dot: "bg-leaf", star: "#fff" },
  coral: { soft: "bg-coral-50", dot: "bg-coral", star: "#fff" },
  grape: { soft: "bg-grape-50", dot: "bg-grape", star: "#FFD23F" },
  pink: { soft: "bg-pink-100", dot: "bg-pink", star: "#fff" },
  orange: { soft: "bg-orange-100", dot: "bg-orange", star: "#fff" },
  mint: { soft: "bg-mint-100", dot: "bg-mint", star: "#fff" },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: Tone;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
};

export function SectionHeading({ id, eyebrow, title, subtitle, tone = "sky", align = "left", invert = false, className = "" }: Props) {
  const center = align === "center";
  const c = toneCls[tone];
  return (
    <motion.div
      className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.08 }}
    >
      <motion.span variants={item} className={`eyebrow ${invert ? "bg-white/15 text-white" : `${c.soft} text-grape`}`}>
        <span className={`grid size-6 place-items-center rounded-full ${c.dot}`}>
          <Sparkle className="size-3.5" color={c.star} />
        </span>
        {eyebrow}
      </motion.span>
      <motion.h2 variants={item} id={id} className={`h-section mt-3 short:mt-2 ${invert ? "!text-white" : ""}`}>
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p variants={item} className={`text-lead mt-3 short:mt-1.5 ${center ? "mx-auto" : ""} ${invert ? "!text-white/80" : ""}`}>
          {subtitle}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
