import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "¿Fabrican muebles a medida?", a: "Sí. Todos nuestros muebles pueden personalizarse en medidas, color, material y tapizado. Nuestro equipo te asesora para encontrar la mejor solución para tu espacio." },
  { q: "¿Realizan envíos?", a: "Realizamos entregas e instalación en Lima Metropolitana y Callao. Para otras ciudades coordinamos envío con operadores logísticos de confianza." },
  { q: "¿Qué materiales utilizan?", a: "Trabajamos con maderas nobles (roble, nogal, cedro), mármoles, travertinos, tapizados como lino, bouclé, cuero y terciopelo de alta gama." },
  { q: "¿Cuál es el tiempo de entrega?", a: "Los tiempos de fabricación van de 3 a 6 semanas dependiendo de la complejidad del proyecto y el nivel de personalización." },
  { q: "¿Ofrecen garantía?", a: "Sí. Todos nuestros muebles cuentan con garantía de fabricación y respaldo post-venta." },
];

export function Faq() {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-luxe max-w-3xl">
        <div className="text-center mb-12">
          <div className="eyebrow mb-3">Preguntas Frecuentes</div>
          <h2 className="font-display text-4xl md:text-5xl">
            Resolvemos tus <em className="text-gold not-italic">dudas</em>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="bg-card border border-border rounded-lg px-6 data-[state=open]:border-gold/60 transition-colors"
            >
              <AccordionTrigger className="text-left font-display text-lg hover:no-underline hover:text-gold py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
