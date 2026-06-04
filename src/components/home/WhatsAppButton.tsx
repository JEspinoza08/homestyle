import { MessageCircle } from "lucide-react";

export const WHATSAPP_NUMBER = "51900467772"; // Reemplazar con número real
export const buildWhatsAppUrl = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl("Hola HOME STYLE, me interesa solicitar una cotización.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white rounded-full shadow-luxe p-4 transition-all hover:scale-105 group"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden md:inline pr-2 font-semibold text-sm">WhatsApp</span>
      <span className="absolute inset-0 rounded-full animate-ping bg-[#25D366]/40 -z-10" />
    </a>
  );
}
