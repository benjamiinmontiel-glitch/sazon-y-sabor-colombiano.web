export default function Footer() {
  return (
    <footer className="bg-foreground py-10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="font-heading text-2xl font-bold text-background mb-2">
          Sazón y Sabor Colombiano
        </p>
        <p className="text-background/60 text-sm">
          El auténtico sabor de Colombia en Alicante
        </p>
        <div className="mt-6 border-t border-background/10 pt-6">
          <p className="text-background/40 text-xs">
            © {new Date().getFullYear()} Sazón y Sabor Colombiano. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
