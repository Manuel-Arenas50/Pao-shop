"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";

import Filters from "./Filters";
import MobileFilters from "./MobileFilters";
import CatalogHero from "./CatalogoHero";
import CatalogSearch from "./CatalogoSearch";
import CatalogToolbar from "./CatalogoToolbar";
import ProductGrid from "./ProductGrid";

const categories = [
  "Todos",
  "Vestidos",
  "Blusas",
  "Suéteres",
  "Pantalones",
  "Jeans",
  "Accesorios",
];

const sizes = ["XS", "S", "M", "L", "XL"];

const colors = [
  { name: "Lavanda", value: "bg-purple-300" },
  { name: "Blanco", value: "bg-white border" },
  { name: "Negro", value: "bg-black" },
  { name: "Rosa", value: "bg-pink-300" },
  { name: "Azul", value: "bg-blue-400" },
];

export default function Catalog() {
  const [category, setCategory] = useState("Todos");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "Todos") {
      result = result.filter((product) => product.category === category);
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        product.name.toLowerCase().includes(query),
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [category, search, sort]);

  const clearFilters = () => {
    setCategory("Todos");
    setSelectedSize("");
    setSelectedColor("");
    setSearch("");
    setSort("featured");
  };

  return (
    <>
      <CatalogHero />

      <section className="mx-auto max-w-7xl px-6 py-10">
        <CatalogSearch
          search={search}
          setSearch={setSearch}
          openFilters={() => setMobileFilters(true)}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[230px_1fr]">
          <aside className="hidden lg:block">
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
          </aside>

          <div>
            <CatalogToolbar
              productCount={filteredProducts.length}
              sort={sort}
              setSort={setSort}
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
    </>
  );
}
