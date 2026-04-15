"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export function WhatsAppButton() {
  // Convert hotline to WhatsApp format (remove spaces, parentheses, plus)
  const phone = SITE_CONFIG.hotline.replace(/[\s()+-]/g, "");

  return (
    <a
      href={`https://wa.me/${phone}?text=Hi%2C%20I%27m%20interested%20in%20your%20tours.%20Can%20you%20help%20me%20plan%20my%20trip%3F`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-ui text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95 sm:bottom-8 sm:right-8"
    >
      <MessageCircle className="h-5 w-5 fill-white" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
