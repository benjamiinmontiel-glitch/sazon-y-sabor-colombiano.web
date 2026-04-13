import exteriorImg from "@/assets/restaurant-exterior.png";

export default function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={exteriorImg}
                alt="Restaurante Sazón y Sabor Colombiano en Alicante"
                className="w-full h-80 md:h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-colombia-yellow/20 rounded-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-colombia-red/10 rounded-2xl -z-10" />
          </div>

          {/* Text */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-widest">Sobre nosotros</span>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground leading-tight">
              Donde cada plato cuenta una{" "}
              <span className="text-gradient-warm">historia</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Somos un restaurante familiar que nació del amor por la cocina colombiana. 
              Cada receta lleva el sabor de la tradición, preparada con ingredientes 
              frescos y ese toque casero que solo se encuentra en los hogares de Colombia.
            </p>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Aquí no solo vienes a comer, <strong className="text-foreground">vienes a sentirte como en casa</strong>. 
              Un rincón de Colombia en el corazón de Alicante.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">200+</div>
                <div className="text-sm text-muted-foreground mt-1">Reseñas</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">4.2★</div>
                <div className="text-sm text-muted-foreground mt-1">Valoración</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10€</div>
                <div className="text-sm text-muted-foreground mt-1">Desde</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
