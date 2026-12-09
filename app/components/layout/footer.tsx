import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { LIVE_PROJECTS, NAV_LINKS } from "@/lib/constants";

export const Footer: React.FC = () => (
  <footer className="bg-[#070f1d] text-white">
    <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-8">
      <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image src="/brand/itwadura-mark-white.svg" alt="itWADURA" width={44} height={44} className="h-11 w-auto object-contain" />
            <span className="font-[family-name:var(--font-display)] text-xl font-extrabold">itWADURA</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            Websites, business software and automation that help growing businesses win more customers.
          </p>
          <a href="mailto:deeghayuarandara12@gmail.com" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#ff9a4d]">
            <Mail className="h-4 w-4" /> deeghayuarandara12@gmail.com
          </a>
        </div>

        <div className="lg:col-span-3 lg:col-start-7">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#ff9a4d]">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            {NAV_LINKS.map((l) => (
              <li key={l.name}><Link href={l.href} className="hover:text-white">{l.name}</Link></li>
            ))}
            <li><Link href="/#contact" className="hover:text-white">Get a Free Quote</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#ff9a4d]">Recent projects</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/70">
            {LIVE_PROJECTS.map((p) => (
              <li key={p.id}>
                <Link href={`/work/${p.id}`} className="inline-flex items-center gap-1 hover:text-white">
                  {p.name} <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="pt-8 text-xs text-white/45">© {new Date().getFullYear()} itWADURA. All rights reserved.</p>
    </div>
  </footer>
);
