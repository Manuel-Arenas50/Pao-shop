import { X } from "lucide-react";
import Filters from "./Filters";

interface FilterItem {
  name: string;
  value: string;
}

interface Props {
  open: boolean;
  close: () => void;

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

export default function MobileFilters({
  open,
  close,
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
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-black/40" onClick={close} />

      <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filtrar productos</h2>

          <button onClick={close} aria-label="Cerrar filtros">
            <X size={22} />
          </button>
        </div>

        <Filters
          category={category}
          setCategory={setCategory}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
          clearFilters={clearFilters}
          categories={categories}
          sizes={sizes}
          colors={colors}
        />

        <button
          onClick={close}
          className="mt-8 w-full bg-[#72246c] py-4 text-sm font-medium text-white"
        >
          Ver productos
        </button>
      </div>
    </div>
  );
}
