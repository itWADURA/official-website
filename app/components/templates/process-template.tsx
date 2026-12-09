"use client";

import React, { useRef } from "react";
import { MessageCircle, PenTool, Hammer, Rocket } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HOW_STEPS } from "@/lib/constants";
import { SectionHeader } from "@/app/components/ui/section-header";

const ICONS = [MessageCircle, PenTool, Hammer, Rocket];

export const ProcessTemplate: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative bg-[#f6f8fc] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="How it works"
          title="From first chat to launch,"
          accent="simple and stress-free."
          description="No surprises and no technical headaches. Here is exactly what happens when you work with us."
        />

        <div ref={ref} className="relative">
          {/* progress rail (desktop) */}
          <div className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-0.5 bg-[rgba(11,27,51,0.1)] lg:block">
            <motion.div className="h-full origin-left bg-gradient-to-r from-[#ff7a1a] to-[#ff4d4d]" style={{ scaleX: fill }} />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_STEPS.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.1, duration: 0.55 }}
                  className="lift-card relative rounded-3xl border border-[rgba(11,27,51,0.08)] bg-white p-7 text-center"
                >
                  <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0b1b33] text-white shadow-lg shadow-[#0b1b33]/25">
                    <Icon className="h-7 w-7" />
                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#ff7a1a] font-mono text-[11px] font-bold text-white ring-4 ring-white">
                      {s.step}
                    </span>
                  </span>
                  <h3 className="mt-5 text-lg font-extrabold text-[#0b1b33]">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5b6678]">{s.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
