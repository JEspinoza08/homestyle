import { motion } from "motion/react";
import { MessageSquare, PencilRuler, Hammer, Truck, Wrench } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Asesoría", desc: "Conversamos sobre tu espacio, gustos y presupuesto." },
  { icon: PencilRuler, title: "Diseño", desc: "Diseñamos planos 3D con materiales y acabados." },
  { icon: Hammer, title: "Fabricación", desc: "Producimos tu mueble con maestros artesanos." },
  { icon: Truck, title: "Entrega", desc: "Coordinamos transporte seguro en Lima y Callao." },
  { icon: Wrench, title: "Instalación", desc: "Montamos cada pieza en su lugar exacto." },
];

export function Process() {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container-luxe">
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="eyebrow mb-3">Cómo trabajamos</div>
          <h2 className="font-display text-4xl md:text-5xl">
            Nuestro <em className="text-gold not-italic">Proceso</em>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 lg:left-0 lg:right-0 lg:top-12 top-0 bottom-0 lg:bottom-auto lg:h-px w-px lg:w-full bg-border" />
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-5">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative text-center lg:px-3"
              >
                <div className="relative mx-auto h-24 w-24 rounded-full bg-background border border-border flex items-center justify-center mb-5 shadow-soft">
                  <s.icon className="w-9 h-9 text-gold" />
                  <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full bg-charcoal text-cream text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-xl text-charcoal">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-[200px] mx-auto">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
