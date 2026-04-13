import bandejaImg from "@/assets/bandeja-paisa.png";
import arrozImg from "@/assets/arroz-con-pollo.png";
import empanadaImg from "@/assets/empanadas.png";
import pescadoImg from "@/assets/pescado-frito.png";

const dishes = [
  {
    name: "Bandeja Paisa",
    description: "El plato insignia de Colombia: arroz, frijoles, chicharrón, huevo, aguacate, plátano maduro y carne molida.",
    image: bandejaImg,
    featured: true,
  },
  {
    name: "Arroz con Pollo",
    description: "Arroz colombiano con pollo jugoso, sazonado con especias tradicionales y acompañado de plátano frito.",
    image: arrozImg,
    featured: false,
  },
  {
    name: "Empanadas Colombianas",
    description: "Crujientes por fuera, rellenas de carne y papa. El snack perfecto para abrir el apetito.",
    image: empanadaImg,
    featured: false,
  },
  {
    name: "Pescado Frito",
    description: "Pescado entero frito al punto perfecto, con patacones, ensalada fresca y limón.",
    image: pescadoImg,
    featured: false,
  },
];

export default function MenuSection() {
  return (
    <section id="carta" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Nuestra Carta</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
            Platos que <span className="text-gradient-warm">enamoran</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Cada plato es una experiencia. Sabores auténticos que te transportan a Colombia.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 gap-8">
          {dishes.map((dish) => (
            <div
              key={dish.name}
              className={`hover-lift group bg-card rounded-2xl overflow-hidden shadow-lg border border-border/50 ${
                dish.featured ? "sm:col-span-2 md:grid md:grid-cols-2" : ""
              }`}
            >
              <div className="overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className={`w-full object-cover food-card-img ${
                    dish.featured ? "h-64 md:h-full" : "h-56"
                  }`}
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                {dish.featured && (
                  <span className="inline-block w-fit px-3 py-1 rounded-full bg-colombia-yellow/20 text-sm font-semibold text-warm mb-3">
                    ⭐ Plato Estrella
                  </span>
                )}
                <h3 className="font-heading text-2xl font-bold text-foreground">{dish.name}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
