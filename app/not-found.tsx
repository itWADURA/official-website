import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/app/components/layout/navbar";
import { Footer } from "@/app/components/layout/footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0b1b33]">
      <Navbar />
      <main className="relative flex-1 overflow-hidden px-6 pb-28 pt-36 sm:pb-36 sm:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 dot-grid opacity-60" />
        <div className="relative mx-auto max-w-6xl">
          <div aria-hidden="true" className="select-none font-[family-name:var(--font-display)] text-[clamp(7rem,26vw,20rem)] font-extrabold leading-none tracking-[-0.04em] text-[#e9f2f8]">404<span className="text-[#ff7a1a]">.</span></div>
          <div className="max-w-xl sm:-mt-5">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">We couldn&apos;t find that page.</h1>
            <p className="mt-5 text-lg leading-relaxed text-[#5b6678]">The link may have changed, or the page may no longer be here. Let&apos;s get you back on track.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/" className="btn-cta inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
              <Link href="/#contact" className="inline-flex items-center gap-1.5 px-2 py-3 text-sm font-semibold text-[#193b63] hover:underline">Contact us <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
