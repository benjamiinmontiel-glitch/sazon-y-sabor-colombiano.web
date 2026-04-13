import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "Calle Ejemplo, 12, 03001 Alicante",
    href: "https://maps.google.com/?q=Alicante+Spain",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+34 600 000 000",
    href: "tel:+34600000000",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@sazonysabor.es",
    href: "mailto:info@sazonysabor.es",
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lun-Dom: 12:00 – 23:00",
    href: undefined,
  },
];

export default function ContactSection() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Contacto</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
            Ven a <span className="text-gradient-warm">visitarnos</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-6">
            {contactInfo.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.label}</h3>
                  {item.href ? (
                    <a href={item.href} className="text-muted-foreground hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-80 md:h-full min-h-[300px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50047.38282040065!2d-0.5274818!3d38.3451682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd6236bded82f8f3%3A0x40f1c3f9c9e3020!2sAlicante!5e0!3m2!1ses!2ses!4v1699000000000!5m2!1ses!2ses"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Sazón y Sabor Colombiano"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
