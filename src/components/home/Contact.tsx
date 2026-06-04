import { useState, FormEvent } from "react";
import { motion } from "motion/react";
import { Phone, Instagram, MapPin, Clock, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from "./WhatsAppButton";

export function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    correo: "",
    producto: "Comedores",
    mensaje: "",
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hola HOME STYLE, soy ${form.nombre}.
• Teléfono: ${form.telefono}
• Correo: ${form.correo}
• Producto de interés: ${form.producto}
• Mensaje: ${form.mensaje}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-charcoal text-cream">
      <div className="container-luxe grid lg:grid-cols-2 gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="eyebrow mb-3">Contacto</div>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">
            Hagamos realidad tu <em className="text-gold not-italic">proyecto</em>
          </h2>
          <p className="mt-5 text-cream/70 max-w-md">
            Cuéntanos sobre tu espacio y recibe una cotización personalizada por WhatsApp en menos de 24 horas.
          </p>

          <div className="mt-10 space-y-5">
            <a href={buildWhatsAppUrl("Hola HOME STYLE")} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
              <div className="h-11 w-11 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <MessageCircle size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-gold">WhatsApp</div>
                <div className="font-semibold">+51 900 467 772</div>
              </div>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
              <div className="h-11 w-11 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0 group-hover:bg-gold group-hover:text-charcoal transition-colors">
                <Instagram size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-gold">Instagram</div>
                <div className="font-semibold">@homestyle.pe</div>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-gold">Ubicación</div>
                <div className="font-semibold">Lima, Perú · Cobertura Lima y Callao</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                <Clock size={18} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-gold">Horario</div>
                <div className="font-semibold">Lun – Sáb · 9:00 a 19:00</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={onSubmit}
          className="bg-cream/[0.04] border border-cream/10 rounded-lg p-8 md:p-10 backdrop-blur"
        >
          <h3 className="font-display text-2xl text-cream mb-6">Solicita tu cotización</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Nombre" value={form.nombre} onChange={(v) => setForm({ ...form, nombre: v })} required />
            <Field label="Teléfono" value={form.telefono} onChange={(v) => setForm({ ...form, telefono: v })} required />
          </div>
          <Field label="Correo" type="email" value={form.correo} onChange={(v) => setForm({ ...form, correo: v })} required />

          <label className="block mt-4">
            <span className="text-xs uppercase tracking-widest text-cream/60 font-semibold">Producto de interés</span>
            <select
              value={form.producto}
              onChange={(e) => setForm({ ...form, producto: e.target.value })}
              className="mt-2 w-full bg-charcoal border border-cream/15 rounded-md px-4 py-3 text-cream focus:border-gold focus:outline-none"
            >
              {["Comedores", "Salas", "Mesas de Centro", "Muebles Personalizados", "Proyecto Integral"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <label className="block mt-4">
            <span className="text-xs uppercase tracking-widest text-cream/60 font-semibold">Mensaje</span>
            <textarea
              rows={4}
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              placeholder="Cuéntanos sobre tu proyecto..."
              className="mt-2 w-full bg-charcoal border border-cream/15 rounded-md px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none resize-none"
            />
          </label>

          <button type="submit" className="btn-primary w-full mt-6">
            <Phone size={16} /> Enviar por WhatsApp
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-widest text-cream/60 font-semibold">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-charcoal border border-cream/15 rounded-md px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold focus:outline-none"
      />
    </label>
  );
}
