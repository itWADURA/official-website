"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { LIVE_PROJECTS } from "@/lib/constants";
import { SectionHeader } from "@/app/components/ui/section-header";
import { Reveal } from "@/app/components/ui/reveal";
import { ProjectPreview } from "@/app/components/ui/project-preview";

export const WorkTemplate: React.FC = () => (
  <section id="work" className="relative overflow-hidden bg-[#0b1b33] py-24 sm:py-32">
    <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-70" />
    <div className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#2b7bb9]/25 blur-[120px]" />
    <div className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-[#ff7a1a]/15 blur-[120px]" />

    <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
      <SectionHeader
        dark
        eyebrow="Our work"
        title="Real businesses."
        accent="Live and working today."
        description="A few of the websites and systems we have designed and launched. Open any of them and see for yourself."
      />

      <div className="grid gap-7 md:grid-cols-2">
        {LIVE_PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.08}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:border-[#ff7a1a]/50 hover:bg-white/[0.07]">
              <Link href={`/work/${p.id}`} className="block" aria-label={`${p.name} case study`}>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#13294a]">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={`${p.name} website screenshot`}
                      fill
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  ) : (
                    <div className="absolute inset-0 p-8" style={{ background: `linear-gradient(135deg, ${p.accent[0]}, ${p.accent[1]})` }}>
                      <ProjectPreview kind={p.preview} />
                    </div>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0b1b33]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1b33]">
                      View case study <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                  </span>
                </div>
              </Link>

              <div className="p-6 sm:p-7">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#ff9a4d]">{p.type}</span>
                <h3 className="mt-2 text-2xl font-extrabold text-white">{p.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/65">{p.summary}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70">{t}</span>
                    ))}
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-white hover:text-[#ff9a4d]"
                  >
                    Visit site <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 text-center">
        <p className="text-white/70">Want something like this for your business?</p>
        <a href="#contact" className="btn-cta mt-4 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white">
          Start your project <ArrowUpRight className="h-4 w-4" />
        </a>
      </Reveal>
    </div>
  </section>
);
