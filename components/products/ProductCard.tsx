import Link from "next/link";
import { Heart, ShoppingBag } from "lucide-react";

type Product = {
  id: number;
  name: string;
  slug: string;
  price: number;
  category: string;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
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

        <button
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-sm transition hover:text-[#72246c]"
          aria-label="Agregar a favoritos"
        >
          <Heart size={18} />
        </button>

        <button className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2 bg-[#72246c] py-3 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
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
