import { Phone } from "lucide-react";

export default function StickyCallButton() {
  return (
    <a
      href="tel:+34600000000"
      className="fixed bottom-6 right-6 z-50 md:hidden w-14 h-14 rounded-full gradient-warm shadow-2xl flex items-center justify-center hover-lift"
      aria-label="Llamar ahora"
    >
      <Phone className="w-6 h-6 text-primary-foreground" />
    </a>
  );
}
