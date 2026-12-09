import React from "react";
import { MessageCircle } from "lucide-react";

/** Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, with country code) to enable. */
export const WhatsAppButton: React.FC = () => {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  if (!number) return null;
  const text = encodeURIComponent("Hi itWADURA, I'd like to discuss a project.");
  return (
    <a
      href={`https://wa.me/${number}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with itWADURA on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition hover:-translate-y-1 hover:bg-[#1fb957]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
};
