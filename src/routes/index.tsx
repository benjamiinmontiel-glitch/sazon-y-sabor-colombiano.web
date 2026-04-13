import { createFileRoute } from "@tanstack/react-router";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WhyUsSection from "@/components/WhyUsSection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StickyCallButton from "@/components/StickyCallButton";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sazón y Sabor Colombiano — Restaurante Colombiano en Alicante" },
      { name: "description", content: "El auténtico sabor de Colombia en Alicante. Comida casera, abundante y llena de tradición. Bandeja paisa, empanadas, sancocho y más. ⭐ 4.2/5" },
      { property: "og:title", content: "Sazón y Sabor Colombiano — Restaurante Colombiano en Alicante" },
      { property: "og:description", content: "Platos caseros, abundantes y llenos de tradición colombiana en el corazón de Alicante." },
      { property: "og:type", content: "restaurant" },
    ],
  }),
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <WhyUsSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <CTASection />
        <ContactSection />
      </main>
      <Footer />
      <StickyCallButton />
    </>
  );
}
