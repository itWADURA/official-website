"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { INDUSTRIES, LIVE_PROJECTS } from "@/lib/constants";
import { requestQuote } from "@/lib/quote";
import { SectionHeader } from "@/app/components/ui/section-header";

export const IndustriesTemplate: React.FC = () => {
  const [id, setId] = useState(INDUSTRIES[0].id);
  const ind = INDUSTRIES.find((i) => i.id === id)!;
  const project = LIVE_PROJECTS.find((p) => p.id === ind.projectId);

  return (
    <section id="industries" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Built for your business"
          title="What would we build"
          accent="for you?"
          description="Pick your kind of business and see what we would put together for you."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {INDUSTRIES.map((i) => (
            <button
              key={i.id}
              onClick={() => setId(i.id)}
              aria-pressed={i.id === id}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
                i.id === id
                  ? "border-transparent bg-[#0b1b33] text-white shadow-lg shadow-[#0b1b33]/20"
                  : "border-[rgba(11,27,51,0.12)] bg-white text-[#0b1b33] hover:border-[#ff7a1a] hover:text-[#e8650a]"
              }`}
            >
              {i.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ind.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid overflow-hidden rounded-[2rem] border border-[rgba(11,27,51,0.08)] bg-gradient-to-br from-[#fffaf5] via-white to-[#f0f8fc] shadow-[0_30px_70px_-40px_rgba(11,27,51,0.3)] md:grid-cols-5"
          >
            <div className="p-8 sm:p-12 md:col-span-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3e8] px-3 py-1 text-xs font-semibold text-[#a83f00]">
                <Sparkles className="h-3 w-3" /> Your solution
              </span>
              <h3 className="mt-4 text-3xl font-extrabold leading-tight text-[#0b1b33] sm:text-4xl">{ind.headline}</h3>
              <ul className="mt-7 space-y-3.5">
                {ind.build.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * i }}
                    className="flex items-start gap-3 text-[#0b1b33]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#193b63] text-[11px] font-bold text-white">{i + 1}</span>
                    <span className="font-medium">{b}</span>
                  </motion.li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={() => requestQuote(ind.service)}
                className="btn-cta mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
              >
                Get a quote for my business <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="relative min-h-[240px] bg-[#0b1b33] md:col-span-2">
              {project?.image ? (
                <>
                  <div className="absolute inset-x-6 top-7 overflow-hidden rounded-xl border border-white/15 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.8)]">
                    <div className="relative aspect-[16/10]">
                      <Image src={project.image} alt={project.name} fill sizes="400px" className="object-cover object-top" />
                    </div>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">We built this</p>
                    <Link href={`/work/${project.id}`} className="mt-1 inline-flex items-center gap-1 text-lg font-bold text-white hover:underline">
                      {project.name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                  <p className="text-xl font-bold leading-snug text-white/90">
                    Every business is different.
                    <span className="gradient-text-warm block">Let&apos;s design yours.</span>
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
