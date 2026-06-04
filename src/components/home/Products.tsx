import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import p1 from "@/assets/prod-1.jpg";
import p2 from "@/assets/prod-2.jpg";
import p3 from "@/assets/prod-3.jpg";
import p4 from "@/assets/prod-4.jpg";
import p5 from "@/assets/prod-5.jpg";
import p6 from "@/assets/prod-6.jpg";
import { buildWhatsAppUrl } from "./WhatsAppButton";

const products = [
  { name: "Comedor Modern Luxury", desc: "Mesa de nogal con sillas tapizadas en crema.", material: "Nogal · Bouclé", img: p1 },
  { name: "Comedor Stone Collection", desc: "Tope de travertino con base de bronce cepillado.", material: "Travertino · Bronce", img: p2 },
  { name: "Sala Nordic Premium", desc: "Sofá en lino beige con patas de roble macizo.", material: "Lino · Roble", img: p3 },
  { name: "Sala Modular Elegance", desc: "Modular en bouclé marfil con asientos profundos.", material: "Bouclé · Acero", img: p4 },
  { name: "Mesa Centro Contemporary", desc: "Tope de mármol con base de oro cepillado.", material: "Mármol · Latón", img: p5 },
  { name: "Home Office Premium", desc: "Escritorio y estantería en nogal con detalles en cuero.", material: "Nogal · Cuero", img: p6 },
];

export function Products() {
  return (
    <section id="productos" className="py-24 md:py-32 bg-background">
      <div className="container-luxe">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="eyebrow mb-3">Showroom</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Piezas destacadas de <em className="text-gold not-italic">la colección</em>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Una selección de nuestros muebles más solicitados. Cada pieza puede
            personalizarse en medidas, color y acabado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {products.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group bg-card rounded-lg overflow-hidden shadow-soft hover:shadow-luxe transition-all"
            >
              <div className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl md:text-2xl text-charcoal">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-xs uppercase tracking-widest text-gold font-semibold">
                    {p.material}
                  </span>
                  <a
                    href={buildWhatsAppUrl(`Hola, me interesa el producto: ${p.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-charcoal hover:text-gold inline-flex items-center gap-1 transition-colors"
                  >
                    Cotizar <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
