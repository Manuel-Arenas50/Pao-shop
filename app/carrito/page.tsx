"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { useShop } from "@/context/ShopContext";

import CartItem from "@/components/carrito/CartItem";
import CartSummary from "@/components/carrito/CartSummary";

export default function CarritoPage() {
  const { cart } = useShop();

  if (cart.length === 0) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <ShoppingBag size={45} className="text-gray-300" />

        <h1 className="mt-6 text-2xl font-semibold text-gray-900">
          Tu carrito está vacío
        </h1>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          Todavía no has agregado ningún producto a tu carrito.
        </p>

        <Link
          href="/catalogo"
          className="mt-6 bg-[#72246c] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5f1d5a]"
        >
          Explorar catálogo
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* HEADER */}
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Pao Shop
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-gray-900">
          Mi carrito
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Revisa tus productos antes de finalizar tu compra.
        </p>
      </div>

      {/* CONTENIDO */}
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        {/* PRODUCTOS */}
        <section>
          {cart.map((item) => (
            <CartItem
              key={`${item.product.id}-${item.size}-${item.color}`}
              item={item}
            />
          ))}
        </section>

        {/* RESUMEN */}
        <CartSummary />
      </div>
    </main>
  );
}
