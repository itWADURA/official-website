"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Globe, Layout, BarChart3, Zap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { LIVE_PROJECTS, OFFERINGS } from "@/lib/constants";
import { requestQuote } from "@/lib/quote";
import { SectionHeader } from "@/app/components/ui/section-header";
import { ProjectPreview } from "@/app/components/ui/project-preview";

const ICONS = { website: Globe, software: Layout, dashboard: BarChart3, automation: Zap };

export const ServicesTemplate: React.FC = () => {
  const [active, setActive] = useState(0);
  const o = OFFERINGS[active];
  const project = LIVE_PROJECTS.find((p) => p.id === o.projectId);

  return (
    <section id="services" className="relative bg-[#f6f8fc] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="What we do"
          title="Everything your business needs to"
          accent="look great and run smoothly."
          description="Pick what you need. We handle the design, the technology and the details."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Tabs */}
          <div className="flex gap-3 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {OFFERINGS.map((item, i) => {
              const Icon = ICONS[item.id];
              const on = i === active;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex shrink-0 items-center gap-4 rounded-2xl border p-4 text-left transition-all lg:p-5 ${
                    on
                      ? "border-transparent bg-[#0b1b33] text-white shadow-[0_20px_40px_-20px_rgba(11,27,51,0.6)]"
                      : "border-[rgba(11,27,51,0.08)] bg-white text-[#0b1b33] hover:border-[#193b63]/30"
                  }`}
                >
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${on ? "bg-[#ff7a1a] text-white" : "bg-[#f0f8fc] text-[#193b63]"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-semibold leading-snug">{item.tab}</span>
                  <ArrowRight className={`ml-auto hidden h-4 w-4 transition-all lg:block ${on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`} />
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={o.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid h-full overflow-hidden rounded-3xl border border-[rgba(11,27,51,0.08)] bg-white shadow-[0_30px_70px_-40px_rgba(11,27,51,0.35)] md:grid-cols-2"
              >
                <div className="flex flex-col p-8 sm:p-10">
                  <h3 className="text-2xl font-extrabold leading-tight text-[#0b1b33] sm:text-3xl">{o.title}</h3>
                  <p className="mt-3 text-[#5b6678] leading-relaxed">{o.pitch}</p>
                  <ul className="mt-6 space-y-3">
                    {o.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm font-medium text-[#0b1b33]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                          <Check className="h-3 w-3 text-emerald-600" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    onClick={() => requestQuote(o.service)}
                    className="btn-cta mt-8 inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                  >
                    Get a quote for this <ArrowRight className="h-4 w-4" />
                  </a>
                </div>

                <div className="relative min-h-[260px] bg-gradient-to-br from-[#f0f8fc] to-[#dcecf7] md:min-h-full">
                  {project?.image ? (
                    <>
                      <div className="absolute inset-x-5 top-6 overflow-hidden rounded-xl border border-[rgba(11,27,51,0.12)] bg-white shadow-[0_24px_50px_-20px_rgba(11,27,51,0.5)] sm:inset-x-6">
                        <div className="flex items-center gap-1.5 border-b border-[rgba(11,27,51,0.07)] bg-[#f6f8fc] px-3 py-2">
                          <span className="h-2 w-2 rounded-full bg-[#f87171]/80" />
                          <span className="h-2 w-2 rounded-full bg-[#fbbf24]/80" />
                          <span className="h-2 w-2 rounded-full bg-[#34d399]/80" />
                          <span className="ml-2 truncate font-mono text-[9px] text-[#5b6678]">{project.domain}</span>
                        </div>
                        <div className="relative aspect-[16/10]">
                          <Image src={project.image} alt={`${project.name} example`} fill sizes="400px" className="object-cover object-top" />
                        </div>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#dcecf7] via-[#dcecf7]/80 to-transparent p-5 pt-10">
                        <p className="text-[11px] font-mono uppercase tracking-wider text-[#5b6678]">Example from our work</p>
                        <Link href={`/work/${project.id}`} className="mt-0.5 inline-flex items-center gap-1 text-sm font-bold text-[#0b1b33] hover:underline">
                          {project.name} <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </>
                  ) : project ? (
                    <div className="absolute inset-0 p-8"><ProjectPreview kind={project.preview} /></div>
                  ) : (
                    <AutomationVisual />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const AutomationVisual: React.FC = () => (
  <div className="absolute inset-0 flex flex-col justify-center gap-3 p-8">
    {[
      ["Customer places an order", "#2b7bb9"],
      ["Stock updates automatically", "#193b63"],
      ["Invoice sent to the customer", "#ff7a1a"],
      ["You get a WhatsApp alert", "#10b981"],
    ].map(([t, c], i) => (
      <motion.div
        key={t}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.12 * i }}
        className="flex items-center gap-3 rounded-xl border border-white bg-white/90 px-4 py-3 shadow-sm"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white" style={{ background: c }}>{i + 1}</span>
        <span className="text-sm font-semibold text-[#0b1b33]">{t}</span>
      </motion.div>
    ))}
  </div>
);
