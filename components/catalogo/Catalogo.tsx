"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";

import type { Category, Color, Size } from "@/data/interface/Products";

import Filters from "./Filters";
import MobileFilters from "./MobileFilters";
import CatalogHero from "./CatalogoHero";
import CatalogSearch from "./CatalogoSearch";
import CatalogToolbar from "./CatalogoToolbar";
import ProductGrid from "./ProductGrid";

const categories: (Category | "Todos")[] = [
  "Todos",
  "Vestidos",
  "Blusas",
  "Suéteres",
  "Pantalones",
  "Jeans",
  "Accesorios",
];

const sizes: Size[] = ["XS", "S", "M", "L", "XL"];

const colors: {
  name: Color;
  value: string;
}[] = [
  {
    name: "Lavanda",
    value: "bg-purple-300",
  },
  {
    name: "Blanco",
    value: "bg-white border",
  },
  {
    name: "Negro",
    value: "bg-black",
  },
  {
    name: "Rosa",
    value: "bg-pink-300",
  },
  {
    name: "Azul",
    value: "bg-blue-400",
  },
  {
    name: "Amarillo",
    value: "bg-yellow-300",
  },
];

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

export default function Catalog() {
  const [filters, setFilters] = useState<Filtros>({
    category: "Todos",
    size: "",
    color: "",
    minPrice: "",
    maxPrice: "",
    search: "",
    sort: "featured",
  });

  const [mobileFilters, setMobileFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    const minPrice = filters.minPrice === "" ? 0 : filters.minPrice;

    const maxPrice = filters.maxPrice === "" ? Infinity : filters.maxPrice;

    let result = products.filter((product) => {
      const matchesCategory =
        filters.category === "Todos" || product.category === filters.category;

      const matchesSize =
        filters.size === "" || product.sizes.includes(filters.size);

      const matchesColor =
        filters.color === "" || product.colors.includes(filters.color);

      const matchesPrice =
        product.price >= minPrice && product.price <= maxPrice;

      const matchesSearch =
        filters.search.trim() === "" ||
        product.name
          .toLowerCase()
          .includes(filters.search.toLowerCase().trim());

      return (
        matchesCategory &&
        matchesSize &&
        matchesColor &&
        matchesPrice &&
        matchesSearch
      );
    });

    if (filters.sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (filters.sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [filters]);

  const clearFilters = () => {
    setFilters({
      category: "Todos",
      size: "",
      color: "",
      minPrice: "",
      maxPrice: "",
      search: "",
      sort: "featured",
    });
  };

  return (
    <>
      <CatalogHero />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <CatalogSearch
          search={filters.search}
          setSearch={(value) =>
            setFilters((prev) => ({
              ...prev,
              search: value,
            }))
          }
          openFilters={() => setMobileFilters(true)}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block">
            <Filters
              filters={filters}
              setFilters={setFilters}
              clearFilters={clearFilters}
              categories={categories}
              sizes={sizes}
              colors={colors}
            />
          </aside>

          <div>
            <CatalogToolbar
              productCount={filteredProducts.length}
              sort={filters.sort}
              setSort={(value) =>
                setFilters((prev) => ({
                  ...prev,
                  sort: value,
                }))
              }
            />

            <ProductGrid
              products={filteredProducts}
              clearFilters={clearFilters}
            />
          </div>
        </div>
      </section>

      <MobileFilters
        open={mobileFilters}
        close={() => setMobileFilters(false)}
        filters={filters}
        setFilters={setFilters}
        clearFilters={clearFilters}
        categories={categories}
        sizes={sizes}
        colors={colors}
      />
    </>
  );
}
