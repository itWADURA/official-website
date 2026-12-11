"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center bg-[#f6f8fc] px-6 py-24 text-[#0b1b33]">
      <div className="mx-auto w-full max-w-3xl">
        <p className="text-sm font-bold text-[#193b63]">itWADURA</p>
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">Something went wrong.</h1>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-[#5b6678]">Please try again, or return to the homepage and continue from there.</p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button onClick={reset} className="btn-cta rounded-full px-7 py-3.5 text-sm font-semibold text-white">Try again</button>
          <Link href="/" className="text-sm font-semibold text-[#193b63] hover:underline">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
