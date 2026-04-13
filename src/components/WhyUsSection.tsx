import { UtensilsCrossed, Wallet, Heart, ChefHat } from "lucide-react";

const reasons = [
  {
    icon: ChefHat,
    title: "Comida casera auténtica",
    description: "Recetas tradicionales colombianas preparadas con amor, como las hacía la abuela.",
  },
  {
    icon: Wallet,
    title: "Precios asequibles",
    description: "Platos completos y generosos desde 10€. Calidad y cantidad al mejor precio.",
  },
  {
    icon: UtensilsCrossed,
    title: "Platos abundantes",
    description: "Porciones generosas para que salgas satisfecho. Aquí nadie se queda con hambre.",
  },
  {
    icon: Heart,
    title: "Atención familiar",
    description: "Te tratamos como de la familia. Un ambiente cálido y cercano te espera.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Por qué elegirnos</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
            Lo que nos hace <span className="text-gradient-warm">especiales</span>
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="hover-lift bg-card rounded-2xl p-8 text-center shadow-md border border-border/50"
            >
              <div className="mx-auto w-16 h-16 rounded-2xl gradient-warm flex items-center justify-center mb-6">
                <reason.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">{reason.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
