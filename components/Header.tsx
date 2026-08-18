"use client";

import { HeartIcon } from "@primer/octicons-react";
import { Handbag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useShop } from "@/context/ShopContext";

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

  const { favorites, cartCount } = useShop();

  return (
    <header className="h-17 border-b border-gray-100 bg-white">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
        {/* LOGO */}
        <Link href="/">
          <Image
            src="/images/Logo.png"
            alt="Logotipo Pao Shop"
            width={130}
            height={130}
          />
        </Link>

        {/* NAV */}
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

        {/* ICONOS */}
        <div className="flex items-center gap-5 text-purple-900">
          {/* FAVORITOS */}
          <Link href="/favoritos" aria-label="Favoritos" className="relative">
            <HeartIcon />

            {favorites.length > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#72246c] px-1 text-[10px] font-semibold text-white">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* CARRITO */}
          <Link href="/carrito" aria-label="Carrito" className="relative">
            <Handbag size={18} />

            {cartCount > 0 && (
              <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#72246c] px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
