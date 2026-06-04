import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "./WhatsAppButton";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#categorias", label: "Catálogo" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 pt-16 pb-8 border-t border-cream/5">
      <div className="container-luxe grid md:grid-cols-3 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gold/15 ring-1 ring-gold/40 flex items-center justify-center text-gold font-display text-sm tracking-widest">HS</div>
            <div>
              <div className="font-display text-xl text-cream tracking-wider">HOME STYLE</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">Premium Furniture</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-cream/60 max-w-xs">
            Fabricamos comedores, salas y muebles personalizados con acabados premium en Lima y Callao.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Navegación</h4>
          <ul className="space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-gold transition-colors">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream mb-4">Síguenos</h4>
          <div className="flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="h-10 w-10 rounded-full border border-cream/15 hover:bg-gold hover:text-charcoal hover:border-gold flex items-center justify-center transition-all">
              <Instagram size={16} />
            </a>
            <a href={buildWhatsAppUrl("Hola HOME STYLE")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="h-10 w-10 rounded-full border border-cream/15 hover:bg-gold hover:text-charcoal hover:border-gold flex items-center justify-center transition-all">
              <MessageCircle size={16} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="h-10 w-10 rounded-full border border-cream/15 hover:bg-gold hover:text-charcoal hover:border-gold flex items-center justify-center transition-all">
              <Facebook size={16} />
            </a>
          </div>
          <p className="mt-6 text-xs text-cream/50">Lima · Callao · Perú</p>
        </div>
      </div>
      <div className="container-luxe pt-6 border-t border-cream/10 flex flex-col md:flex-row gap-3 justify-between text-xs text-cream/50">
        <p>HOME STYLE © 2026 — Todos los derechos reservados.</p>
        <p>Diseñado con elegancia en Lima, Perú.</p>
      </div>
    </footer>
  );
}
