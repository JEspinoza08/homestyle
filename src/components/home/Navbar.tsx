import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logohomestyle.jpg";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#categorias", label: "Catálogo" },
  { href: "#productos", label: "Productos" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md shadow-soft py-3"
          : "bg-charcoal/80 backdrop-blur-sm py-5"
      }`}
    >
      <div className="container-luxe flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <div className="h-11 w-11 rounded-full bg-gold/15 ring-1 ring-gold/40 flex items-center justify-center text-gold font-display text-sm tracking-widest transition-transform group-hover:scale-105">
            HS
          </div>
          <div className="leading-tight">
            <div className="font-display text-cream text-lg tracking-wider">HOME STYLE</div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">Premium Furniture</div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-cream/85 hover:text-gold transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-gold after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="#contacto" className="btn-primary !py-3 !px-6">Cotizar</a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-cream p-2"
          aria-label="Menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-charcoal border-t border-gold/15 animate-fade-in">
          <nav className="container-luxe py-6 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-cream/90 hover:text-gold border-b border-cream/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="btn-primary mt-4"
            >
              Solicitar Cotización
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
