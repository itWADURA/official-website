"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowRight, Check, Target, Palette, Smartphone, LifeBuoy, BellRing, Boxes,
} from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BENEFITS, HERO_WORDS } from "@/lib/constants";
import { Button } from "@/app/components/ui/button";

const ICONS = { target: Target, palette: Palette, smartphone: Smartphone, "life-buoy": LifeBuoy };

export const HeroTemplate: React.FC = () => {
  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWordIdx((i) => (i + 1) % HERO_WORDS.length), 2400);
    return () => clearInterval(t);
  }, []);

  // Mouse-driven 3D tilt for the collage
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });

  return (
    <section id="hero" className="relative overflow-hidden bg-white pb-16 pt-32 md:pt-40">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        {/* Top accent: glowing line with a travelling light + soft beam */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2b7bb9]/40 to-transparent" />
        <div className="hero-sweep absolute top-0 h-[2px] w-1/4 bg-gradient-to-r from-transparent via-[#ff7a1a] to-transparent" />
        <div className="hero-beam absolute -top-10 left-1/2 h-72 w-[60%] -translate-x-1/2 bg-gradient-to-b from-[#8ccff0]/25 to-transparent blur-2xl" />
        <div className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[#8ccff0]/30 blur-[110px] animate-blob" />
        <div className="absolute -right-16 top-32 h-[380px] w-[380px] rounded-full bg-[#ff7a1a]/15 blur-[110px] animate-blob" />
        <div
          className="absolute inset-0 dot-grid"
          style={{ maskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)", WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 75%)" }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-12 lg:px-8">
        {/* Copy */}
        <div className="lg:col-span-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6 }}
            className="text-[2.5rem] font-extrabold leading-[1.08] text-[#0b1b33] sm:text-6xl lg:text-[64px]"
          >
            We build the digital tools that help{" "}
            <span className="relative inline-block min-w-[3ch] align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_WORDS[wordIdx]}
                  initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
                  transition={{ duration: 0.4 }}
                  className="gradient-text-warm inline-block"
                >
                  {HERO_WORDS[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            win more customers.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-[#5b6678]"
          >
            Websites that win trust, systems that save hours. We design and build the tools behind your business,
            so you spend less time on admin and more time with customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href="/#contact" variant="primary" size="lg" icon={<ArrowRight className="h-5 w-5" />}>
              Get a Free Quote
            </Button>
            <Button href="/#work" variant="secondary" size="lg">
              See Our Work
            </Button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#0b1b33]"
          >
            {["Free consultation", "Mobile-friendly by default", "Support after launch"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                  <Check className="h-3 w-3 text-emerald-600" />
                </span>
                {t}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Interactive collage */}
        <div
          className="relative lg:col-span-6"
          style={{ perspective: 1200 }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width - 0.5);
            my.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
        >
          <motion.div
            style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative mx-auto aspect-[1/1] w-full max-w-[640px] sm:aspect-[5/4]"
          >
            <Frame src="/work/stones-and-stories.png" domain="stonesandstories…" className="absolute left-0 top-[4%] w-[64%]" z={10} />
            <Frame src="/work/ciamox.png" domain="ciamox.app" className="absolute right-0 top-0 w-[58%]" z={30} />
            <Frame src="/work/solar-analytics.png" domain="solar dashboard" className="absolute bottom-[8%] left-[10%] w-[72%] sm:bottom-0 sm:left-[14%] sm:w-[64%]" z={50} />

            <div className="absolute bottom-[1%] left-1 z-[70] animate-floaty rounded-2xl sm:-left-4 sm:bottom-[22%] border border-white/60 bg-white/90 px-3 py-2.5 shadow-[0_20px_40px_-12px_rgba(11,27,51,0.35)] backdrop-blur sm:px-4 sm:py-3" style={{ transform: "translateZ(70px)" }}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff3e8] text-[#ff7a1a]"><BellRing className="h-4 w-4" /></span>
                <div>
                  <p className="text-xs font-bold text-[#0b1b33]">New enquiry received</p>
                  <p className="text-[11px] text-[#5b6678]">via your website · just now</p>
                </div>
              </div>
            </div>
            <div className="absolute bottom-[1%] right-1 z-[70] hidden animate-floaty-slow rounded-2xl sm:-right-3 sm:bottom-[10%] sm:block border border-white/60 bg-white/90 px-4 py-3 shadow-[0_20px_40px_-12px_rgba(11,27,51,0.35)] backdrop-blur" style={{ transform: "translateZ(90px)" }}>
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f8fc] text-[#2b7bb9]"><Boxes className="h-4 w-4" /></span>
                <div>
                  <p className="text-xs font-bold text-[#0b1b33]">Stock updated</p>
                  <p className="text-[11px] text-[#5b6678]">automatically after each sale</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Benefits row */}
      <div className="relative mx-auto mt-12 max-w-7xl px-6 sm:mt-20 lg:px-8">
        <div className="grid gap-px overflow-hidden rounded-3xl border border-[rgba(11,27,51,0.08)] bg-[rgba(11,27,51,0.08)] shadow-[0_20px_50px_-30px_rgba(11,27,51,0.25)] sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => {
            const Icon = ICONS[b.icon];
            return (
              <div key={b.title} className="group bg-white p-7 transition-colors hover:bg-[#fffaf5]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f0f8fc] text-[#193b63] transition-colors group-hover:bg-[#ff7a1a] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-[#0b1b33]">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5b6678]">{b.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const Frame: React.FC<{ src: string; domain: string; className?: string; z: number }> = ({ src, domain, className, z }) => (
  <div
    className={`${className} overflow-hidden rounded-2xl border border-[rgba(11,27,51,0.1)] bg-white shadow-[0_30px_60px_-20px_rgba(11,27,51,0.4)]`}
    style={{ zIndex: z, transform: `translateZ(${z}px)` }}
  >
    <div className="flex items-center gap-1.5 border-b border-[rgba(11,27,51,0.07)] bg-[#f6f8fc] px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-[#f87171]/80" />
      <span className="h-2 w-2 rounded-full bg-[#fbbf24]/80" />
      <span className="h-2 w-2 rounded-full bg-[#34d399]/80" />
      <span className="ml-2 truncate font-mono text-[9px] text-[#5b6678]">{domain}</span>
    </div>
    <div className="relative aspect-[16/10]">
      <Image src={src} alt="" fill sizes="400px" className="object-cover object-top" />
    </div>
  </div>
);
