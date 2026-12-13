"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Loader2, Mail, Clock, Globe,
  ShoppingBag, Layout, Zap, HelpCircle, ShieldCheck, MessageCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT_BUDGET_TIERS, CONTACT_SERVICES } from "@/lib/constants";
import { QUOTE_EVENT } from "@/lib/quote";
import { Input, Textarea } from "@/app/components/ui/input";

const ICONS = { globe: Globe, "shopping-bag": ShoppingBag, layout: Layout, zap: Zap, help: HelpCircle };
const STEPS = ["What you need", "About your project", "Your details"];
const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

export const ContactTemplate: React.FC = () => {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    service: "", businessName: "", message: "", budget: CONTACT_BUDGET_TIERS[0], name: "", email: "", phone: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [msg, setMsg] = useState("");
  const focusNextStep = useRef(false);

  const focusStepHeading = (heading: HTMLHeadingElement | null) => {
    if (heading && focusNextStep.current) {
      focusNextStep.current = false;
      heading.focus();
    }
  };

  const goToStep = (nextStep: number) => {
    focusNextStep.current = true;
    setStep(nextStep);
  };

  useEffect(() => {
    const onQuote = (e: Event) => {
      setData((d) => ({ ...d, service: (e as CustomEvent<string>).detail }));
      if (step === 0) focusNextStep.current = true;
      setStep((s) => (s === 0 ? 1 : s));
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, [step]);

  const canNext =
    step === 0 ? !!data.service : step === 1 ? data.message.trim().length > 4 : !!data.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);

  const submit = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Something went wrong.");
      setMsg(j.message);
      setStatus("success");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  const waText = encodeURIComponent(
    `Hi itWADURA, I'm ${data.name || "interested"}${data.businessName ? " from " + data.businessName : ""}. I'd like help with: ${data.service || "a project"}.`
  );

  return (
    <section id="contact" className="relative overflow-hidden bg-[#0b1b33] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 dot-grid-light opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-[#ff7a1a]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#2b7bb9]/25 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Pitch */}
        <div className="lg:col-span-5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a4d]">Free quote</span>
          <h2 className="mt-3 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">
            Ready to get more customers? <span className="gradient-text-warm">Let&apos;s talk.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/70">
            Answer three quick questions and we&apos;ll come back with a clear plan and a quote. It takes about a minute.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              [Clock, "A reply within one business day"],
              [ShieldCheck, "Your ideas stay private and confidential"],
              [MessageCircle, "No pressure, no obligation"],
            ].map(([Icon, text]) => {
              const I = Icon as typeof Clock;
              return (
                <li key={text as string} className="flex items-center gap-3 text-white/85">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#ff9a4d]"><I className="h-5 w-5" /></span>
                  {text as string}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="mailto:deeghayuarandara12@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10">
              <Mail className="h-4 w-4" /> deeghayuarandara12@gmail.com
            </a>
            {WHATSAPP && (
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1fb957]">
                <MessageCircle className="h-4 w-4" /> WhatsApp us
              </a>
            )}
          </div>
        </div>

        {/* Wizard */}
        <div className="lg:col-span-7">
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] sm:p-10">
            {status === "success" ? (
              <div className="py-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }} className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" />
                </motion.div>
                <h3 tabIndex={-1} ref={(heading) => heading?.focus()} className="mt-5 text-2xl font-extrabold text-[#0b1b33]">Thank you, we&apos;ve got it!</h3>
                <p className="mx-auto mt-2 max-w-md text-[#5b6678]">{msg}</p>
                {WHATSAPP && (
                  <a href={`https://wa.me/${WHATSAPP}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white">
                    <MessageCircle className="h-4 w-4" /> Chat with us on WhatsApp now
                  </a>
                )}
              </div>
            ) : (
              <>
                {/* progress */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#5b6678]">
                    {STEPS.map((s, i) => (
                      <span key={s} className={i <= step ? "text-[#0b1b33]" : ""}>{i + 1}. {s}</span>
                    ))}
                  </div>
                  <div className="mt-3 h-1.5 rounded-full bg-[#eef1f6]">
                    <motion.div className="h-full rounded-full bg-gradient-to-r from-[#ff7a1a] to-[#ff4d4d]" animate={{ width: `${((step + 1) / 3) * 100}%` }} />
                  </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                    {step === 0 && (
                      <div>
                        <h3 tabIndex={-1} ref={focusStepHeading} className="text-2xl font-extrabold text-[#0b1b33]">What do you need help with?</h3>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          {CONTACT_SERVICES.map((s) => {
                            const Icon = ICONS[s.icon];
                            const on = data.service === s.value;
                            return (
                              <button
                                key={s.value}
                                type="button"
                                onClick={() => setData({ ...data, service: s.value })}
                                aria-pressed={on}
                                className={`flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all ${
                                  on ? "border-[#ff7a1a] bg-[#fff3e8]" : "border-[rgba(11,27,51,0.09)] hover:border-[#193b63]/40"
                                }`}
                              >
                                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${on ? "bg-[#ff7a1a] text-white" : "bg-[#f0f8fc] text-[#193b63]"}`}>
                                  <Icon className="h-5 w-5" />
                                </span>
                                <span>
                                  <span className="block font-bold text-[#0b1b33]">{s.label}</span>
                                  <span className="block text-xs text-[#5b6678]">{s.hint}</span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-5">
                        <h3 tabIndex={-1} ref={focusStepHeading} className="text-2xl font-extrabold text-[#0b1b33]">Tell us a little about it</h3>
                        <Input id="businessName" label="Business name (optional)" placeholder="e.g. Sunrise Café" value={data.businessName} onChange={(e) => setData({ ...data, businessName: e.target.value })} />
                        <Textarea id="message" required label="What would you like to achieve? *" placeholder="e.g. I want customers to book online and see my menu and prices…" value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} />
                        <div>
                          <span className="block text-xs font-semibold tracking-wide text-[#193b63]">Rough size of the project</span>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {CONTACT_BUDGET_TIERS.map((b) => (
                              <button key={b} type="button" aria-pressed={data.budget === b} onClick={() => setData({ ...data, budget: b })}
                                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${data.budget === b ? "border-[#0b1b33] bg-[#0b1b33] text-white" : "border-[rgba(11,27,51,0.14)] text-[#0b1b33] hover:border-[#ff7a1a]"}`}>
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-5">
                        <h3 tabIndex={-1} ref={focusStepHeading} className="text-2xl font-extrabold text-[#0b1b33]">Where can we reach you?</h3>
                        <Input id="name" required label="Your name *" placeholder="Your full name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Input id="email" type="email" required label="Email *" placeholder="you@company.com" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
                          <Input id="phone" type="tel" label="Phone / WhatsApp" placeholder="Optional" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} />
                        </div>
                        {status === "error" && (
                          <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                            <AlertCircle className="h-4 w-4 shrink-0" /> {msg}
                          </div>
                        )}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="mt-8 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => goToStep(step - 1)}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold text-[#5b6678] hover:text-[#0b1b33] ${step === 0 ? "invisible" : ""}`}
                  >
                    <ArrowLeft className="h-4 w-4" /> Back
                  </button>
                  {step < 2 ? (
                    <button
                      type="button"
                      disabled={!canNext}
                      onClick={() => goToStep(step + 1)}
                      className="btn-cta inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white disabled:pointer-events-none disabled:opacity-40"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canNext || status === "loading"}
                      onClick={submit}
                      className="btn-cta inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white disabled:pointer-events-none disabled:opacity-40"
                    >
                      {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      {status === "loading" ? "Sending…" : "Get my free quote"}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
