import { motion } from "motion/react";
import { Sparkles, Hammer, Gem, Headphones, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: Sparkles, title: "Diseño Exclusivo", desc: "Piezas únicas pensadas para tu espacio." },
  { icon: Hammer, title: "Fabricación Personalizada", desc: "A la medida exacta de tus necesidades." },
  { icon: Gem, title: "Materiales de Alta Calidad", desc: "Maderas nobles, mármoles y tapizados premium." },
  { icon: Headphones, title: "Asesoría Profesional", desc: "Te acompañamos en cada decisión de diseño." },
  { icon: ShieldCheck, title: "Garantía de Satisfacción", desc: "Respaldamos cada mueble que fabricamos." },
  { icon: Truck, title: "Entrega Segura", desc: "Despacho e instalación en Lima y Callao." },
];

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-luxe grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <div className="eyebrow mb-3">Por qué elegirnos</div>
            <h2 className="font-display text-4xl md:text-5xl leading-tight">
              Calidad que se <em className="text-gold not-italic">siente</em> en cada pieza.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Trabajamos con maestros artesanos peruanos para garantizar acabados
              impecables y muebles que perduran generaciones.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group bg-card border border-border rounded-lg p-7 hover:border-gold/60 hover:shadow-luxe transition-all"
            >
              <div className="h-12 w-12 rounded-md bg-secondary text-gold flex items-center justify-center mb-5 group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <it.icon size={22} />
              </div>
              <h3 className="font-display text-xl text-charcoal">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
