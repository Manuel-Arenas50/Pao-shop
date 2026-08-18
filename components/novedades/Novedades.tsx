import { products } from "@/data/products";
import ProductCard from "../products/ProductCard";

export default function Novedades() {
  const novedades = [...products].sort((a, b) => b.id - a.id).slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-10 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.25em] text-[#72246c]">
          Lo más nuevo
        </p>

        <h2 className="mt-3 font-serif text-4xl text-gray-900 md:text-5xl">
          Novedades
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500">
          Descubre nuestras últimas prendas y encuentra ese look que estabas
          buscando.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
        {novedades.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
