"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { Button } from "@/app/components/ui/button";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV_LINKS.map((l) => l.href.replace("/#", "")).concat("contact").forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-xl border-b border-[rgba(11,27,51,0.07)] shadow-[0_8px_30px_-12px_rgba(11,27,51,0.15)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/brand/itwadura-mark-navy.svg" alt="itWADURA" width={44} height={44} priority className="h-11 w-auto object-contain" />
          <span className="font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-[#193b63]">
            itWADURA
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace("/#", "");
            const on = active === id;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  on ? "text-[#0b1b33]" : "text-[#5b6678] hover:text-[#0b1b33]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-[#193b63]/[0.07]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/#contact" variant="primary" size="md" icon={<ArrowRight className="h-4 w-4" />}>
            Get a Free Quote
          </Button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 text-[#193b63] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      {isOpen && (
        <div className="border-b border-[rgba(11,27,51,0.08)] bg-white px-6 pb-6 pt-2 shadow-xl lg:hidden">
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-gray-100 py-3.5 text-base font-medium text-[#0b1b33]"
              >
                {link.name}
              </Link>
            ))}
            <Link href="/#contact" className="btn-cta mt-5 inline-flex h-12 w-full items-center justify-center rounded-full px-7 text-base font-semibold text-white" onClick={() => setIsOpen(false)}>
              Get a Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
