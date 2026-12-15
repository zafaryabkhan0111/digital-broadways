import { useEffect } from "react";
import { useSettings } from "@/lib/api";

const WA_ICON = (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.03c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24s-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29z" />
  </svg>
);

export default function WhatsAppButton() {
  const { data: s } = useSettings();
  const num = (s?.whatsapp_number || "").replace(/\D/g, "");
  if (!num || num.length < 10 || s.whatsapp_number.includes("XXXX")) return null;
  const text = encodeURIComponent(s.whatsapp_message || "Hi Digital Broadways!");
  return (
    <a
      href={`https://wa.me/${num}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-click-to-chat"
      aria-label="Chat with Digital Broadways on WhatsApp"
      className="group fixed bottom-5 left-5 z-[65] flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 font-bold text-[#06231a] shadow-[0_10px_36px_rgba(37,211,102,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_44px_rgba(37,211,102,0.55)]"
    >
      {WA_ICON}
      <span className="hidden text-sm sm:inline">WhatsApp Us</span>
    </a>
  );
}
