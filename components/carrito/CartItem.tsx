"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";

import type { CartItem as CartItemType } from "./interface/Carrito";
import { useShop } from "@/context/ShopContext";

interface Props {
  item: CartItemType;
}

export default function CartItem({ item }: Props) {
  const { updateQuantity, removeFromCart } = useShop();

  const { product, quantity, size, color } = item;

  return (
    <article className="flex gap-5 border-b border-gray-200 py-6">
      {/* IMAGEN */}
      <div className="relative h-32 w-24 shrink-0 overflow-hidden bg-[#f5f1f5]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* INFORMACIÓN */}
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                {product.category}
              </p>

              <h2 className="mt-1 font-medium text-gray-900">{product.name}</h2>
            </div>

            <p className="font-semibold text-[#72246c]">
              ${(product.price * quantity).toFixed(2)}
            </p>
          </div>

          <div className="mt-2 flex gap-4 text-sm text-gray-500">
            <span>Color: {color}</span>
            <span>Talla: {size}</span>
          </div>
        </div>

        {/* CONTROLES */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center border border-gray-300">
            <button
              type="button"
              onClick={() =>
                updateQuantity(product.id, size, color, quantity - 1)
              }
              className="flex h-9 w-9 items-center justify-center hover:bg-gray-100"
              aria-label="Disminuir cantidad"
            >
              <Minus size={14} />
            </button>

            <span className="flex h-9 w-10 items-center justify-center text-sm">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() =>
                updateQuantity(product.id, size, color, quantity + 1)
              }
              className="flex h-9 w-9 items-center justify-center hover:bg-gray-100"
              aria-label="Aumentar cantidad"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeFromCart(product.id, size, color)}
            className="flex items-center gap-2 text-sm text-gray-500 transition hover:text-red-600"
          >
            <Trash2 size={16} />
            Eliminar
          </button>
        </div>
      </div>
    </article>
  );
}
