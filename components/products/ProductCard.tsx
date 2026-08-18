"use client";

import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";

import type { Producto } from "@/data/interface/Products";
import { useShop } from "@/context/ShopContext";

interface ProductCardProps {
  product: Producto;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleFavorite, isFavorite } = useShop();

  const favorite = isFavorite(product.id);

  const handleFavorite = () => {
    toggleFavorite(product);
  };

  const handleAddToCart = () => {
    addToCart(product, product.sizes[0], product.colors[0], 1);
  };

  return (
    <article className="group">
      <div className="relative overflow-hidden bg-[#f5f1f5]">
        <Link href={`/producto/${product.slug}`}>
          <img
            src={product.image}
            alt={product.name}
            className="aspect-3/4 w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* FAVORITO */}
        <button
          type="button"
          onClick={handleFavorite}
          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition ${
            favorite ? "text-[#72246c]" : "text-gray-700 hover:text-[#72246c]"
          }`}
          aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>

        {/* CARRITO */}
        <button
          type="button"
          onClick={handleAddToCart}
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
  );
}
