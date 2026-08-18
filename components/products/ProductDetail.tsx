"use client";

import { useState } from "react";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";

import type { Producto, Size, Color } from "@/data/interface/Products";

import { useShop } from "@/context/ShopContext";

interface ProductDetailProps {
  product: Producto;
}

export const ProductDetail = ({ product }: ProductDetailProps) => {
  const { addToCart, toggleFavorite, isFavorite } = useShop();

  const [selectedSize, setSelectedSize] = useState<Size>(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState<Color>(product.colors[0]);
  const [quantity, setQuantity] = useState(1);

  const favorite = isFavorite(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="grid gap-10 md:grid-cols-2">
        {/* IMAGEN */}
        <div className="overflow-hidden bg-[#f5f1f5]">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-3/4 w-full object-cover"
          />
        </div>

        {/* INFORMACIÓN */}
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-widest text-gray-500">
            {product.category}
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-gray-900 md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-2xl font-semibold text-[#72246c]">
            ${product.price.toFixed(2)}
          </p>

          <div className="my-8 h-px bg-gray-200" />

          {/* COLOR */}
          <div>
            <h2 className="text-sm font-medium text-gray-900">Color</h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`rounded border px-4 py-2 text-sm transition ${
                    selectedColor === color
                      ? "border-[#72246c] bg-[#72246c] text-white"
                      : "border-gray-300 text-gray-700 hover:border-[#72246c]"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* TALLA */}
          <div className="mt-6">
            <h2 className="text-sm font-medium text-gray-900">Talla</h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-12 rounded border px-4 py-2 text-sm transition ${
                    selectedSize === size
                      ? "border-[#72246c] bg-[#72246c] text-white"
                      : "border-gray-300 text-gray-700 hover:border-[#72246c]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CANTIDAD */}
          <div className="mt-6">
            <h2 className="text-sm font-medium text-gray-900">Cantidad</h2>

            <div className="mt-3 flex w-fit items-center border border-gray-300">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                className="flex h-11 w-11 items-center justify-center hover:bg-gray-100"
                aria-label="Disminuir cantidad"
              >
                <Minus size={16} />
              </button>

              <span className="flex h-11 w-12 items-center justify-center text-sm">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((current) => current + 1)}
                className="flex h-11 w-11 items-center justify-center hover:bg-gray-100"
                aria-label="Aumentar cantidad"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* BOTONES */}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 bg-[#72246c] px-6 py-4 text-sm font-medium text-white transition hover:bg-[#5f1d5a]"
            >
              <ShoppingBag size={18} />
              Agregar al carrito
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(product)}
              className={`flex h-14 w-14 items-center justify-center border transition ${
                favorite
                  ? "border-[#72246c] text-[#72246c]"
                  : "border-gray-300 text-gray-700 hover:border-[#72246c] hover:text-[#72246c]"
              }`}
              aria-label={
                favorite ? "Quitar de favoritos" : "Agregar a favoritos"
              }
            >
              <Heart size={20} fill={favorite ? "currentColor" : "none"} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
