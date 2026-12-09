import React from "react";
import { Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/testimonials";
import { SectionHeader } from "@/app/components/ui/section-header";

export const TestimonialsTemplate: React.FC = () => {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow="Client words"
          title="Trusted by"
          accent="businesses like yours."
          description="What our clients say about working with itWADURA."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="scroll-reveal lift-card rounded-3xl border border-[rgba(17,24,39,0.08)] bg-[#f6f8fc] p-8">
              <Quote className="h-7 w-7 text-[#8ccff0]" />
              <blockquote className="mt-4 text-base leading-relaxed text-[#111827]">{t.quote}</blockquote>
              <figcaption className="mt-6 border-t border-[rgba(17,24,39,0.06)] pt-4">
                <p className="text-sm font-bold text-[#193b63]">{t.name}</p>
                <p className="text-xs text-[#6b7280]">
                  {t.role}, {t.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
