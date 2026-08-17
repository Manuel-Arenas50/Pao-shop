import { HeartIcon, SearchIcon } from "@primer/octicons-react";
import { Handbag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="h-17  border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-serif text-3xl font-semibold italic text-purple-900"
        >
          <Image
            src={"/images/Logo.png"}
            alt="logoTipo tiendas paoshop"
            width={130}
            height={130}
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm text-gray-700 hover:text-purple-900 hover:text-base transition-all p-2"
          >
            Inicio
          </Link>

          <Link
            href="/catalogo"
            className="text-sm text-gray-700 hover:text-purple-900 hover:text-base transition-all p-2"
          >
            Catálogo
          </Link>

          <Link
            href="/novedades"
            className="text-sm text-gray-700 hover:text-purple-900 hover:text-base transition-all p-2"
          >
            Novedades
          </Link>

          <Link
            href="/nosotros"
            className="text-sm text-gray-700 hover:text-purple-900 hover:text-base transition-all p-2"
          >
            Nosotros
          </Link>

          <Link
            href="/contacto"
            className="text-sm text-gray-700 hover:text-purple-900 hover:text-base transition-all p-2"
          >
            Contacto
          </Link>
        </nav>

        <div className="flex items-center gap-5 text-purple-900">
          <button aria-label="Buscar">
            <SearchIcon />
          </button>

          <button aria-label="Cuenta">
            <HeartIcon />
          </button>

          <Link href="/carrito" aria-label="Carrito">
            <Handbag size={18} />
          </Link>
        </div>
      </div>
    </header>
  );
}
