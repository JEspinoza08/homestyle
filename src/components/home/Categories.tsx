import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import comedores from "@/assets/cat-comedores.jpg";
import salas from "@/assets/cat-salas.jpg";
import mesas from "@/assets/cat-mesas.jpg";
import custom from "@/assets/cat-custom.jpg";
import proyectos from "@/assets/cat-proyectos.jpg";
import { buildWhatsAppUrl } from "./WhatsAppButton";

const cats = [
  { title: "Comedores", desc: "Mesas y sillas con acabados premium para cada estilo.", img: comedores },
  { title: "Salas", desc: "Sofás y modulares que definen el alma del hogar.", img: salas },
  { title: "Mesas de Centro", desc: "Piezas escultóricas que complementan tu sala.", img: mesas },
  { title: "Muebles Personalizados", desc: "Diseñados a la medida exacta de tu espacio.", img: custom },
  { title: "Proyectos Integrales", desc: "Equipamiento completo de departamentos y casas.", img: proyectos },
];

export function Categories() {
  return (
    <section id="categorias" className="py-24 md:py-32 bg-secondary">
      <div className="container-luxe">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="eyebrow mb-3">Catálogo</div>
            <h2 className="font-display text-4xl md:text-5xl max-w-xl leading-tight">
              Colecciones diseñadas para <em className="text-gold not-italic">vivir</em>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Explora cada categoría y descubre piezas pensadas para transformar
            tu hogar con elegancia y carácter.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cats.map((c, i) => (
            <motion.a
              key={c.title}
              href={buildWhatsAppUrl(`Hola HOME STYLE, me interesa la colección ${c.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-lg shadow-soft hover:shadow-luxe transition-all bg-card ${
                i === 0 ? "lg:row-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-[3/4] lg:aspect-auto lg:h-full" : "aspect-[4/5]"}`}>
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  width={1024}
                  height={1280}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl">{c.title}</h3>
                    <p className="mt-2 text-cream/75 text-sm max-w-xs">{c.desc}</p>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-gold text-charcoal flex items-center justify-center shrink-0 transition-transform group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
