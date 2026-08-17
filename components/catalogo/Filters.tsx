interface FilterItem {
  name: string;
  value: string;
}

interface Props {
  category: string;
  setCategory: (value: string) => void;
  selectedSize: string;
  setSelectedSize: (value: string) => void;
  selectedColor: string;
  setSelectedColor: (value: string) => void;
  clearFilters: () => void;
  categories: string[];
  sizes: string[];
  colors: FilterItem[];
}

export default function Filters({
  category,
  setCategory,
  selectedSize,
  setSelectedSize,
  selectedColor,
  setSelectedColor,
  clearFilters,
  categories,
  sizes,
  colors,
}: Props) {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider">
          Filtrar por
        </h2>

        <button
          onClick={clearFilters}
          className="text-xs text-[#72246c] hover:underline"
        >
          Limpiar
        </button>
      </div>

      <div className="border-b border-gray-100 pb-7">
        <h3 className="mb-4 text-sm font-medium">Categoría</h3>

        <div className="space-y-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`block text-sm transition ${
                category === item
                  ? "font-medium text-[#72246c]"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-gray-100 py-7">
        <h3 className="mb-4 text-sm font-medium">Precio</h3>

        <div className="flex items-center gap-3">
          <input
            type="number"
            placeholder="Mín."
            className="h-10 w-full border border-gray-200 px-3 text-sm outline-none focus:border-[#72246c]"
          />

          <span className="text-gray-400">—</span>

          <input
            type="number"
            placeholder="Máx."
            className="h-10 w-full border border-gray-200 px-3 text-sm outline-none focus:border-[#72246c]"
          />
        </div>
      </div>

      <div className="border-b border-gray-100 py-7">
        <h3 className="mb-4 text-sm font-medium">Talla</h3>

        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
              className={`flex h-10 w-10 items-center justify-center border text-xs transition ${
                selectedSize === size
                  ? "border-[#72246c] bg-[#72246c] text-white"
                  : "border-gray-200 hover:border-[#72246c]"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="py-7">
        <h3 className="mb-4 text-sm font-medium">Color</h3>

        <div className="flex flex-wrap gap-3">
          {colors.map((color) => (
            <button
              key={color.name}
              title={color.name}
              onClick={() =>
                setSelectedColor(selectedColor === color.name ? "" : color.name)
              }
              className={`h-8 w-8 rounded-full ${color.value} ${
                selectedColor === color.name
                  ? "ring-2 ring-[#72246c] ring-offset-2"
                  : ""
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
