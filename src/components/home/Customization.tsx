import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Ruler, Palette, Sofa, Hammer, Users } from "lucide-react";
import { buildWhatsAppUrl } from "./WhatsAppButton";

const options = {
  Medidas: ["1.40 m", "1.80 m", "2.20 m", "A medida"],
  Material: ["Roble", "Nogal", "Mármol", "Travertino"],
  Color: ["Crema", "Beige", "Charcoal", "Nogal"],
  Tapizado: ["Lino", "Bouclé", "Cuero", "Terciopelo"],
  Sillas: ["4", "6", "8", "10"],
};

const icons: Record<string, typeof Ruler> = {
  Medidas: Ruler,
  Material: Hammer,
  Color: Palette,
  Tapizado: Sofa,
  Sillas: Users,
};

export function Customization() {
  const [sel, setSel] = useState<Record<string, string>>({
    Medidas: "1.80 m",
    Material: "Nogal",
    Color: "Crema",
    Tapizado: "Bouclé",
    Sillas: "6",
  });

  const message = useMemo(
    () =>
      `Hola HOME STYLE, quiero diseñar un mueble personalizado:\n` +
      Object.entries(sel)
        .map(([k, v]) => `• ${k}: ${v}`)
        .join("\n"),
    [sel],
  );

  return (
    <section id="personaliza" className="py-24 md:py-32 bg-charcoal text-cream relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, oklch(0.72 0.115 65 / 0.4), transparent 50%), radial-gradient(circle at 80% 80%, oklch(0.72 0.115 65 / 0.3), transparent 50%)"
      }} />
      <div className="container-luxe relative">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow mb-3">Personalización</div>
          <h2 className="font-display text-4xl md:text-5xl">
            Personaliza tu <em className="text-gold not-italic">mueble ideal</em>
          </h2>
          <p className="mt-5 text-cream/70">
            Elige cada detalle y nosotros lo fabricamos para ti, con acabados premium y entrega garantizada.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-5">
          {Object.entries(options).map(([key, opts]) => {
            const Icon = icons[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-cream/[0.04] border border-cream/10 rounded-lg p-5 backdrop-blur"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon className="w-5 h-5 text-gold" />
                  <h3 className="font-display text-lg">{key}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {opts.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setSel((s) => ({ ...s, [key]: opt }))}
                      className={`px-3 py-2 text-xs font-semibold rounded-md border transition-all ${
                        sel[key] === opt
                          ? "bg-gold text-charcoal border-gold"
                          : "border-cream/15 text-cream/80 hover:border-gold/60 hover:text-gold"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href={buildWhatsAppUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Solicitar Diseño Personalizado
          </a>
        </div>
      </div>
    </section>
  );
}
