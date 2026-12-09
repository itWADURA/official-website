import React from "react";
import type { PreviewKind } from "@/lib/constants";

/** Abstract, CSS-only UI sketches that hint at each project's product type. */
export const ProjectPreview: React.FC<{ kind: PreviewKind }> = ({ kind }) => {
  if (kind === "pos") {
    return (
      <div className="grid grid-cols-[1.6fr_1fr] gap-3 h-full">
        <div className="grid grid-cols-3 gap-2 content-start">
          {["#fb923c", "#f59e0b", "#ef4444", "#10b981", "#f97316", "#eab308"].map((c, i) => (
            <div key={i} className="rounded-lg bg-white/90 p-2 shadow-sm">
              <div className="h-7 rounded-md" style={{ background: c, opacity: 0.85 }} />
              <div className="mt-1.5 h-1.5 w-3/4 rounded bg-[#111827]/15" />
              <div className="mt-1 h-1.5 w-1/2 rounded bg-[#111827]/10" />
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-white/95 p-3 shadow-sm flex flex-col gap-2">
          <div className="h-2 w-1/2 rounded bg-[#111827]/20" />
          {[70, 55, 80].map((w, i) => (
            <div key={i} className="flex justify-between gap-2">
              <div className="h-1.5 rounded bg-[#111827]/12" style={{ width: `${w}%` }} />
              <div className="h-1.5 w-5 rounded bg-[#111827]/20" />
            </div>
          ))}
          <div className="mt-auto rounded-md bg-[#ea580c] py-1.5 text-center text-[9px] font-semibold text-white">
            Charge
          </div>
        </div>
      </div>
    );
  }
  if (kind === "analytics") {
    const bars = [38, 56, 44, 72, 64, 88, 70, 95, 78, 60];
    return (
      <div className="flex h-full flex-col gap-3">
        <div className="grid grid-cols-3 gap-2">
          {["#0ea5e9", "#22c55e", "#f59e0b"].map((c, i) => (
            <div key={i} className="rounded-lg bg-white/90 p-2 shadow-sm">
              <div className="h-1.5 w-1/2 rounded bg-[#111827]/15" />
              <div className="mt-2 h-3 w-3/4 rounded" style={{ background: c, opacity: 0.8 }} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1.5 rounded-lg bg-white/90 p-3 shadow-sm">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-[#0284c7] to-[#38bdf8]"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }
  if (kind === "jewellery") {
    return (
      <div className="flex h-full items-center justify-center gap-5">
        <div className="relative">
          <div className="h-24 w-24 rotate-45 rounded-2xl bg-gradient-to-br from-[#c4b5fd] via-[#a78bfa] to-[#7c3aed] shadow-lg" />
          <div className="absolute inset-3 rotate-45 rounded-xl border border-white/60" />
          <span className="absolute -right-3 -top-3 text-lg text-[#7c3aed]">✦</span>
        </div>
        <div className="space-y-2">
          <div className="h-2.5 w-28 rounded bg-[#111827]/25" />
          <div className="h-1.5 w-20 rounded bg-[#111827]/12" />
          <div className="h-1.5 w-24 rounded bg-[#111827]/12" />
          <div className="mt-3 inline-block rounded-full border border-[#7c3aed]/40 px-3 py-1 text-[9px] font-medium text-[#6d28d9]">
            Bespoke enquiry
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex gap-1.5">
        {["Hair", "Skin", "Bridal", "Nails"].map((t, i) => (
          <span
            key={t}
            className={`rounded-full px-2.5 py-1 text-[9px] font-medium ${
              i === 0 ? "bg-[#be185d] text-white" : "bg-white/90 text-[#9d174d]"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-white/90 p-2.5 shadow-sm">
            <div className="space-y-1.5">
              <div className="h-2 w-16 rounded bg-[#111827]/20" />
              <div className="h-1.5 w-10 rounded bg-[#111827]/10" />
            </div>
            <div className="h-5 w-5 rounded-full bg-[#f9a8d4]" />
          </div>
        ))}
      </div>
    </div>
  );
};
