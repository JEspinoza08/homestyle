import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const items = [
  {
    name: "María Fernández",
    role: "San Isidro, Lima",
    avatar: "https://i.pravatar.cc/120?img=47",
    rating: 5,
    text: "Diseñaron el comedor de mis sueños. Calidad impecable y atención de primer nivel. Lo recomiendo cien por ciento.",
  },
  {
    name: "Carlos Vargas",
    role: "Miraflores, Lima",
    avatar: "https://i.pravatar.cc/120?img=12",
    rating: 5,
    text: "Hicieron toda la sala y comedor de mi departamento. Los acabados son de lujo y cumplieron con cada plazo.",
  },
  {
    name: "Lucía Mendoza",
    role: "Surco, Lima",
    avatar: "https://i.pravatar.cc/120?img=32",
    rating: 5,
    text: "Excelente asesoría y un resultado final que superó mis expectativas. Volveré a trabajar con HOME STYLE.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);
  const next = () => setI((p) => (p + 1) % items.length);
  const t = items[i];

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <div className="text-center max-w-xl mx-auto mb-12">
          <div className="eyebrow mb-3">Testimonios</div>
          <h2 className="font-display text-4xl md:text-5xl">
            Clientes que <em className="text-gold not-italic">nos recomiendan</em>
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-10 md:p-14 shadow-soft text-center min-h-[320px] flex flex-col justify-center">
            <Quote className="w-10 h-10 text-gold/40 mx-auto mb-6" />
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-display text-xl md:text-2xl leading-relaxed text-charcoal">
                  "{t.text}"
                </p>
                <div className="mt-8 flex flex-col items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-gold/40"
                    loading="lazy"
                  />
                  <div>
                    <div className="font-semibold text-charcoal">{t.name}</div>
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{t.role}</div>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, k) => (
                      <Star key={k} size={16} className="fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={prev}
            aria-label="Anterior"
            className="absolute -left-2 md:-left-14 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-card border border-border text-charcoal hover:bg-gold hover:text-charcoal hover:border-gold transition-all flex items-center justify-center shadow-soft"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="Siguiente"
            className="absolute -right-2 md:-right-14 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-card border border-border text-charcoal hover:bg-gold hover:text-charcoal hover:border-gold transition-all flex items-center justify-center shadow-soft"
          >
            <ChevronRight size={20} />
          </button>

          <div className="mt-6 flex justify-center gap-2">
            {items.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Testimonio ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-8 bg-gold" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
