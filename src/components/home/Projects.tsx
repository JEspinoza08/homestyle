import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import j1 from "@/assets/proj-1.jpg";
import j2 from "@/assets/proj-2.jpg";
import j3 from "@/assets/proj-3.jpg";
import j4 from "@/assets/proj-4.jpg";
import j5 from "@/assets/proj-5.jpg";
import j6 from "@/assets/proj-6.jpg";

const items = [
  { src: j1, label: "Comedor residencial", tall: true },
  { src: j2, label: "Sala moderna" },
  { src: j3, label: "Cocina y comedor integral" },
  { src: j4, label: "Dormitorio principal", tall: true },
  { src: j5, label: "Proyecto integral" },
  { src: j6, label: "Vestidor personalizado" },
];

export function Projects() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="proyectos" className="py-24 md:py-32 bg-secondary">
      <div className="container-luxe">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow mb-3">Proyectos</div>
          <h2 className="font-display text-4xl md:text-5xl">
            Espacios reales, <em className="text-gold not-italic">clientes felices</em>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Un vistazo a los hogares que hemos transformado junto a nuestros clientes.
          </p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [&>*]:mb-5">
          {items.map((it, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(it.src)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`group relative w-full overflow-hidden rounded-lg shadow-soft hover:shadow-luxe transition-all block ${
                it.tall ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors flex items-end p-5">
                <span className="text-cream text-sm font-semibold tracking-wide opacity-0 group-hover:opacity-100 transition-opacity">
                  {it.label}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] bg-charcoal/95 backdrop-blur p-6 flex items-center justify-center"
          >
            <button
              onClick={() => setOpen(null)}
              className="absolute top-6 right-6 text-cream/80 hover:text-gold"
              aria-label="Cerrar"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              src={open}
              alt="Proyecto"
              className="max-h-[90vh] max-w-full rounded-lg shadow-luxe"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
