"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";

import { useShop } from "@/context/ShopContext";

export default function FavoriteGrid() {
  const { favorites, toggleFavorite, addToCart } = useShop();

  if (favorites.length === 0) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center text-center">
        <Heart size={40} className="text-gray-300" />

        <h2 className="mt-5 text-xl font-medium text-gray-900">
          No tienes favoritos
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          Guarda los productos que más te gusten y aparecerán aquí.
        </p>

        <Link
          href="/catalogo"
          className="mt-6 bg-[#72246c] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5f1d5a]"
        >
          Explorar catálogo
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {favorites.map((product) => (
        <article key={product.id} className="group">
          <div className="relative overflow-hidden bg-[#f5f1f5]">
            <Link href={`/producto/${product.slug}`}>
              <img
                src={product.image}
                alt={product.name}
                className="aspect-3/4 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>

            {/* QUITAR FAVORITO */}
            <button
              type="button"
              onClick={() => toggleFavorite(product)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#72246c] shadow-sm"
              aria-label="Quitar de favoritos"
            >
              <Heart size={18} fill="currentColor" />
            </button>

            {/* AGREGAR AL CARRITO */}
            <button
              type="button"
              onClick={() =>
                addToCart(product, product.sizes[0], product.colors[0], 1)
              }
              className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 bg-[#72246c] py-3 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 hover:bg-[#5f1d5a]"
            >
              <ShoppingBag size={17} />
              Agregar al carrito
            </button>
          </div>

          <div className="pt-4">
            <p className="text-xs uppercase tracking-wider text-gray-500">
              {product.category}
            </p>

            <Link href={`/producto/${product.slug}`}>
              <h3 className="mt-1 text-base font-medium text-gray-900 hover:text-[#72246c]">
                {product.name}
              </h3>
            </Link>

            <p className="mt-2 font-semibold text-[#72246c]">
              ${product.price.toFixed(2)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
