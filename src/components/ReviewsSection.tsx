import { Star } from "lucide-react";

const reviews = [
  {
    text: "Platos muy ricos y abundantes, perfectos para compartir. La bandeja paisa es espectacular.",
    author: "María G.",
    rating: 5,
  },
  {
    text: "Excelente comida, atención increíble y precios muy económicos. ¡Volveremos seguro!",
    author: "Carlos R.",
    rating: 5,
  },
  {
    text: "Comida casera deliciosa, como hecha en casa. El mejor restaurante colombiano de Alicante.",
    author: "Laura P.",
    rating: 4,
  },
  {
    text: "Las empanadas son las mejores que he probado fuera de Colombia. Muy recomendable.",
    author: "Andrés M.",
    rating: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? "fill-colombia-yellow text-colombia-yellow" : "text-border"}`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Opiniones</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
            Lo que dicen nuestros <span className="text-gradient-warm">clientes</span>
          </h2>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Stars count={4} />
            <span className="text-2xl font-bold text-foreground">4.2 / 5</span>
            <span className="text-muted-foreground">— 200+ reseñas</span>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="hover-lift bg-card rounded-2xl p-6 shadow-md border border-border/50"
            >
              <Stars count={review.rating} />
              <p className="mt-4 text-foreground leading-relaxed italic">"{review.text}"</p>
              <p className="mt-4 text-sm font-semibold text-muted-foreground">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
