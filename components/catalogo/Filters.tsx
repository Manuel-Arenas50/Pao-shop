import type { Category, Color, Size } from "@/data/interface/Products";

type SortOption = "featured" | "price-low" | "price-high" | "name";

interface Filtros {
  category: Category | "Todos";
  size: Size | "";
  color: Color | "";
  minPrice: number | "";
  maxPrice: number | "";
  search: string;
  sort: SortOption;
}

interface ColorOption {
  name: Color;
  value: string;
}

interface Props {
  filters: Filtros;
  setFilters: React.Dispatch<React.SetStateAction<Filtros>>;
  clearFilters: () => void;
  categories: (Category | "Todos")[];
  sizes: Size[];
  colors: ColorOption[];
}

export default function Filters({
  filters,
  setFilters,
  clearFilters,
  categories,
  sizes,
  colors,
}: Props) {
  const updateFilter = <K extends keyof Filtros>(key: K, value: Filtros[K]) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div>
      {/* Encabezado */}
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider">
          Filtrar por
        </h2>

        <button
          onClick={clearFilters}
          className="text-xs text-[#72246c] transition hover:underline"
        >
          Limpiar
        </button>
      </div>

      {/* CATEGORÍA */}
      <div className="border-b border-gray-100 pb-7">
        <h3 className="mb-4 text-sm font-medium">Categoría</h3>

        <div className="space-y-3">
          {categories.map((item) => {
            const isActive = filters.category === item;

            return (
              <button
                key={item}
                onClick={() => updateFilter("category", item)}
                className={`block text-sm transition ${
                  isActive
                    ? "font-medium text-[#72246c]"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* PRECIO */}
      <div className="border-b border-gray-100 py-7">
        <h3 className="mb-4 text-sm font-medium">Precio</h3>

        <div className="flex items-center gap-3">
          <input
            type="number"
            min="0"
            placeholder="Mín."
            value={filters.minPrice}
            onChange={(event) => {
              const value = event.target.value;

              updateFilter("minPrice", value === "" ? "" : Number(value));
            }}
            className="h-10 w-full border border-gray-200 px-3 text-sm outline-none transition focus:border-[#72246c]"
          />

          <span className="text-gray-400">—</span>

          <input
            type="number"
            min="0"
            placeholder="Máx."
            value={filters.maxPrice}
            onChange={(event) => {
              const value = event.target.value;

              updateFilter("maxPrice", value === "" ? "" : Number(value));
            }}
            className="h-10 w-full border border-gray-200 px-3 text-sm outline-none transition focus:border-[#72246c]"
          />
        </div>
      </div>

      {/* TALLA */}
      <div className="border-b border-gray-100 py-7">
        <h3 className="mb-4 text-sm font-medium">Talla</h3>

        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => {
            const isActive = filters.size === size;

            return (
              <button
                key={size}
                onClick={() => updateFilter("size", isActive ? "" : size)}
                className={`flex h-10 w-10 items-center justify-center border text-xs transition ${
                  isActive
                    ? "border-[#72246c] bg-[#72246c] text-white"
                    : "border-gray-200 text-gray-700 hover:border-[#72246c]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* COLOR */}
      <div className="py-7">
        <h3 className="mb-4 text-sm font-medium">Color</h3>

        <div className="flex flex-wrap gap-4">
          {colors.map((color) => {
            const isActive = filters.color === color.name;

            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Color ${color.name}`}
                onClick={() =>
                  updateFilter("color", isActive ? "" : color.name)
                }
                className={`h-8 w-8 rounded-full ${color.value} transition ${
                  isActive
                    ? "ring-2 ring-[#72246c] ring-offset-2"
                    : "hover:scale-110"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
