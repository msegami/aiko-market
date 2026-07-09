import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <input
          type="text"
          placeholder="Buscar productos..."
          className="hidden md:block bg-gray-100 rounded-full px-6 py-3 outline-none w-72"
        />

        <Image
          src="/logo-aiko.png"
          alt="Aiko Market"
          width={280}
          height={120}
          className="object-contain"
        />

        <div className="hidden md:flex gap-6 font-semibold">
          <span>♡ Favoritos</span>
          <span>🛒 Carrito</span>
        </div>
      </div>

      <nav className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-center gap-10 font-semibold">
          <a className="text-amber-700" href="#inicio">INICIO</a>
          <a href="#productos">PRODUCTOS</a>
          <a href="#combos">COMBOS</a>
          <a href="#novedades">NOVEDADES</a>
          <a href="#marcas">MARCAS</a>
          <a href="#contacto">CONTACTO</a>
        </div>
      </nav>
    </header>
  );
}