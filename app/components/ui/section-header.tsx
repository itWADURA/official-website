import React from "react";
import { Reveal } from "@/app/components/ui/reveal";

export const SectionHeader: React.FC<{
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  dark?: boolean;
  align?: "center" | "left";
}> = ({ eyebrow, title, accent, description, dark, align = "center" }) => (
  <Reveal className={`mb-14 max-w-3xl sm:mb-16 ${align === "center" ? "mx-auto text-center" : ""}`}>
    <span className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-[#ff9a4d]" : "text-[#e8650a]"}`}>
      {eyebrow}
    </span>
    <h2 className={`mt-3 text-3xl font-extrabold leading-[1.1] sm:text-5xl ${dark ? "text-white" : "text-[#0b1b33]"}`}>
      {title}{" "}
      {accent && <span className={dark ? "gradient-text-warm" : "gradient-text"}>{accent}</span>}
    </h2>
    {description && (
      <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? "text-white/70" : "text-[#5b6678]"}`}>{description}</p>
    )}
  </Reveal>
);
