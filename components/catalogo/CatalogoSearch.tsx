import { Filter, Search } from "lucide-react";

interface Props {
  search: string;
  setSearch: (value: string) => void;
  openFilters: () => void;
}

export default function CatalogSearch({
  search,
  setSearch,
  openFilters,
}: Props) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-md">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-12 w-full border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-[#72246c]"
        />
      </div>

      <button
        onClick={openFilters}
        className="flex h-12 items-center justify-center gap-2 border border-gray-200 px-5 text-sm md:hidden"
      >
        <Filter size={17} />
        Filtros
      </button>
    </div>
  );
}
