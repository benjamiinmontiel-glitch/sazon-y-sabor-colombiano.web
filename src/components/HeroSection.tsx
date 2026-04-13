import { Phone, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import bandejaImg from "@/assets/bandeja-paisa.png";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={bandejaImg}
          alt="Bandeja paisa colombiana"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="max-w-2xl">
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-colombia-yellow/20 text-colombia-yellow text-sm font-medium mb-6 backdrop-blur-sm border border-colombia-yellow/30">
              🇨🇴 Restaurante Colombiano en Alicante
            </span>
          </div>

          <h1 className="animate-fade-up-delay-1 text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight">
            El auténtico sabor de{" "}
            <span className="text-colombia-yellow">Colombia</span>{" "}
            en Alicante
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-xl leading-relaxed">
            Platos caseros, abundantes y llenos de tradición. Ven a sentirte como en casa.
          </p>

          <div className="animate-fade-up-delay-3 mt-10 flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl" asChild>
              <a href="tel:+34600000000">
                <Phone className="!size-5" />
                Llamar ahora
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#carta">
                <UtensilsCrossed className="!size-5" />
                Ver carta
              </a>
            </Button>
          </div>

          <div className="animate-fade-up-delay-3 mt-8 flex items-center gap-2 text-primary-foreground/70 text-sm">
            <span className="text-colombia-yellow text-lg">★★★★☆</span>
            <span>4.2 / 5 — Más de 200 reseñas</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-primary-foreground/50" />
        </div>
      </div>
    </section>
  );
}
