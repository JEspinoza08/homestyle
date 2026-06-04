import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import craft from "@/assets/about-craft.jpg";

const features = [
  "Fabricación personalizada",
  "Materiales premium",
  "Diseño moderno",
  "Atención personalizada",
  "Entrega garantizada",
];

const stats = [
  { value: 500, suffix: "+", label: "Proyectos realizados" },
  { value: 1000, suffix: "+", label: "Clientes satisfechos" },
  { value: 5, suffix: "+", label: "Años de experiencia" },
  { value: 2, suffix: "", label: "Cobertura Lima y Callao" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const dur = 1600;
          const start = performance.now();
          const step = (t: number) => {
            const p = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 bg-background">
      <div className="container-luxe grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-luxe">
            <img
              src={craft}
              alt="Artesanía y fabricación de muebles HOME STYLE"
              loading="lazy"
              width={1280}
              height={1280}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 hidden md:block bg-charcoal text-cream px-8 py-6 rounded-lg shadow-luxe max-w-[240px]">
            <div className="font-display text-3xl text-gold">+5 años</div>
            <div className="text-xs uppercase tracking-widest mt-1 text-cream/80">
              creando hogares
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="eyebrow mb-4">Nosotros</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Más que muebles, <br />
            <em className="text-gold not-italic">creamos experiencias</em>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed max-w-xl">
            HOME STYLE combina diseño, funcionalidad y artesanía para crear
            muebles que elevan cada espacio. Cada pieza nace de un proceso
            cuidadoso pensado en quien la vivirá.
          </p>

          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-foreground">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                <span className="text-sm font-medium">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-border">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl md:text-4xl text-charcoal">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
