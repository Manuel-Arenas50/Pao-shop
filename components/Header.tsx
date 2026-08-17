"use client";

import { HeartIcon, SearchIcon } from "@primer/octicons-react";
import { Handbag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Inicio",
    href: "/",
  },
  {
    name: "Catálogo",
    href: "/catalogo",
  },
  {
    name: "Novedades",
    href: "/novedades",
  },
  {
    name: "Nosotros",
    href: "/nosotros",
  },
  {
    name: "Contacto",
    href: "/contacto",
  },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="h-17 border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        <Link href="/">
          <Image
            src="/images/Logo.png"
            alt="Logotipo Pao Shop"
            width={130}
            height={130}
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative p-2 text-sm transition-all ${
                  isActive
                    ? "font-medium text-purple-900"
                    : "text-gray-700 hover:text-purple-900"
                }`}
              >
                {item.name}

                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-purple-900" />
                )}
              </Link>
            );
          })}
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
