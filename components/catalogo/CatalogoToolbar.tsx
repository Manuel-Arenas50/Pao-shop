import { ChevronDown } from "lucide-react";

type SortOption = "featured" | "price-low" | "price-high" | "name";

interface Props {
  productCount: number;
  sort: SortOption;
  setSort: (value: SortOption) => void;
}

export default function CatalogToolbar({ productCount, sort, setSort }: Props) {
  return (
    <div className="mb-7 flex items-center justify-between border-b border-gray-100 pb-5">
      <p className="text-sm text-gray-500">
        <span className="font-medium text-gray-900">{productCount}</span>{" "}
        productos
      </p>

      <div className="relative">
        <select
          value={sort}
          onChange={(event) => setSort(event.target.value as SortOption)}
          className="cursor-pointer appearance-none border-none bg-transparent py-2 pl-3 pr-8 text-sm text-gray-700 outline-none"
        >
          <option value="featured">Destacados</option>

          <option value="price-low">Precio: menor a mayor</option>

          <option value="price-high">Precio: mayor a menor</option>

          <option value="name">Nombre</option>
        </select>

        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"
        />
      </div>
    </div>
  );
}
