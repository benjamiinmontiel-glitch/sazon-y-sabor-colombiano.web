import exteriorImg from "@/assets/restaurant-exterior.png";
import bandejaImg from "@/assets/bandeja-paisa.png";
import arrozImg from "@/assets/arroz-con-pollo.png";
import arepasImg from "@/assets/arepas.png";
import empanadaImg from "@/assets/empanadas.png";
import pescadoImg from "@/assets/pescado-frito.png";

const images = [
  { src: exteriorImg, alt: "Exterior del restaurante", span: "col-span-2 row-span-2" },
  { src: bandejaImg, alt: "Bandeja paisa", span: "" },
  { src: arepasImg, alt: "Arepas colombianas", span: "" },
  { src: empanadaImg, alt: "Empanadas colombianas", span: "" },
  { src: arrozImg, alt: "Arroz con pollo", span: "" },
  { src: pescadoImg, alt: "Pescado frito", span: "col-span-2" },
];

export default function GallerySection() {
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-widest">Galería</span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold text-foreground">
            Nuestro <span className="text-gradient-warm">rincón</span> colombiano
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className={`${img.span} overflow-hidden rounded-2xl group`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover min-h-[200px] transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
