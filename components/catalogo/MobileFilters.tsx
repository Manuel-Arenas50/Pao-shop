"use client";

import { X } from "lucide-react";

import type { Category, Color, Size } from "@/data/interface/Products";

import Filters from "./Filters";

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
  open: boolean;
  close: () => void;

  filters: Filtros;

  setFilters: React.Dispatch<React.SetStateAction<Filtros>>;

  clearFilters: () => void;

  categories: (Category | "Todos")[];
  sizes: Size[];
  colors: ColorOption[];
}

export default function MobileFilters({
  open,
  close,
  filters,
  setFilters,
  clearFilters,
  categories,
  sizes,
  colors,
}: Props) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Fondo */}
      <button
        type="button"
        aria-label="Cerrar filtros"
        onClick={close}
        className="absolute inset-0 h-full w-full bg-black/40"
      />

      {/* Panel */}
      <div className="absolute bottom-0 left-0 right-0 max-h-[90vh] overflow-y-auto rounded-t-2xl bg-white p-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Filtros</h2>

          <button
            type="button"
            onClick={close}
            aria-label="Cerrar filtros"
            className="rounded-full p-2 transition hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Filtros */}
        <Filters
          filters={filters}
          setFilters={setFilters}
          clearFilters={clearFilters}
          categories={categories}
          sizes={sizes}
          colors={colors}
        />

        {/* Botón */}
        <button
          type="button"
          onClick={close}
          className="mt-4 w-full bg-[#72246c] py-4 text-sm font-medium text-white transition hover:bg-[#5f1d5a]"
        >
          Ver productos
        </button>
      </div>
    </div>
  );
}
