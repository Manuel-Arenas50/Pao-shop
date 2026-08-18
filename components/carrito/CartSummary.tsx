"use client";

import Link from "next/link";
import { useShop } from "@/context/ShopContext";

export default function CartSummary() {
  const { cartCount, cartTotal } = useShop();

  const shipping = cartTotal >= 200 || cartTotal === 0 ? 0 : 10;

  const total = cartTotal + shipping;

  return (
    <aside className="border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900">
        Resumen del pedido
      </h2>

      <div className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Productos ({cartCount})</span>

          <span className="font-medium">${cartTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Envío</span>

          <span className="font-medium">
            {shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
      </div>

      <div className="my-6 h-px bg-gray-200" />

      <div className="flex justify-between">
        <span className="font-semibold text-gray-900">Total</span>

        <span className="text-xl font-semibold text-[#72246c]">
          ${total.toFixed(2)}
        </span>
      </div>

      <button
        type="button"
        className="mt-6 w-full bg-[#72246c] py-4 text-sm font-medium text-white transition hover:bg-[#5f1d5a]"
      >
        Proceder al pago
      </button>

      <Link
        href="/catalogo"
        className="mt-4 block text-center text-sm text-gray-500 hover:text-[#72246c]"
      >
        Continuar comprando
      </Link>
    </aside>
  );
}
