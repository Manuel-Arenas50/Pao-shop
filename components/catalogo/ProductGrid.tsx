import { SlidersHorizontal } from "lucide-react";
import ProductCard from "../products/ProductCard";
import { Producto } from "@/data/interface/Products";

interface Props {
  products: Producto[];
  clearFilters: () => void;
}

export default function ProductGrid({ products, clearFilters }: Props) {
  if (products.length === 0) {
    return (
      <div className="flex min-h-100 flex-col items-center justify-center text-center">
        <SlidersHorizontal size={35} className="text-gray-300" />

        <h3 className="mt-5 text-lg font-medium">No encontramos productos</h3>

        <p className="mt-2 text-sm text-gray-500">
          Prueba cambiando los filtros o tu búsqueda.
        </p>

        <button
          onClick={clearFilters}
          className="mt-6 bg-[#72246c] px-6 py-3 text-sm font-medium text-white"
        >
          Limpiar filtros
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
