import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="py-20 md:py-28 gradient-warm relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary-foreground/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground leading-tight">
          ¿Listo para disfrutar del verdadero sabor colombiano?
        </h2>
        <p className="mt-6 text-xl text-primary-foreground/80">
          Reserva tu mesa o haz tu pedido. Te esperamos con los brazos abiertos.
        </p>

        <div className="mt-10">
          <Button variant="heroOutline" size="xl" asChild className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/20">
            <a href="tel:+34600000000">
              <Phone className="!size-6" />
              Llamar ahora
            </a>
          </Button>
        </div>

        <p className="mt-6 text-primary-foreground/60 text-lg font-heading font-semibold tracking-wide">
          📞 +34 600 000 000
        </p>
      </div>
    </section>
  );
}
