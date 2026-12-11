import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };
import { Navbar } from "./components/layout/navbar";
import { Footer } from "./components/layout/footer";
import { WhatsAppButton } from "./components/layout/whatsapp-button";
import { HeroTemplate } from "./components/templates/hero-template";
import { ServicesTemplate } from "./components/templates/services-template";
import { WorkTemplate } from "./components/templates/work-template";
import { TestimonialsTemplate } from "./components/templates/testimonials-template";
import { IndustriesTemplate } from "./components/templates/industries-template";
import { ProcessTemplate } from "./components/templates/process-template";
import { FaqTemplate } from "./components/templates/faq-template";
import { ContactTemplate } from "./components/templates/contact-template";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white text-[#0b1b33]">
      <Navbar />
      <main className="relative z-10 flex flex-col">
        <HeroTemplate />
        <ServicesTemplate />
        <WorkTemplate />
        <TestimonialsTemplate />
        <IndustriesTemplate />
        <ProcessTemplate />
        <FaqTemplate />
        <ContactTemplate />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
