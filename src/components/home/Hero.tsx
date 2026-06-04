import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import hero from "@/assets/hero-dining.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero}
          alt="Comedor de lujo HOME STYLE"
          width={1920}
          height={1280}
          className="h-full w-full object-cover scale-110 animate-[heroZoom_18s_ease-out_forwards]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.5) 40%, rgba(0,0,0,0.75) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 container-luxe h-full flex flex-col justify-center text-cream pt-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="eyebrow !text-gold mb-6"
        >
          HOME STYLE · Lima, Perú
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] max-w-4xl"
        >
          Transformamos espacios <br />
          en hogares <em className="text-gold not-italic font-normal">extraordinarios</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-8 max-w-2xl text-base md:text-lg text-cream/85 leading-relaxed"
        >
          Diseñamos y fabricamos comedores, salas y muebles personalizados con
          acabados premium para cada estilo de vida.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a href="#contacto" className="btn-primary">
            Solicitar Cotización <ArrowRight size={16} />
          </a>
          <a href="#productos" className="btn-outline text-cream">
            Ver Catálogo
          </a>
        </motion.div>
      </div>

      <a
        href="#nosotros"
        aria-label="Desplazar hacia abajo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-cream/70 hover:text-gold transition-colors"
      >
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </a>

      <style>{`
        @keyframes heroZoom { from { transform: scale(1.18); } to { transform: scale(1.02); } }
      `}</style>
    </section>
  );
}
