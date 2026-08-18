import FavoriteGrid from "@/components/favoritos/FavoriteGrid";

export default function FavoritosPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-10">
        <p className="text-sm uppercase tracking-widest text-gray-500">
          Pao Shop
        </p>

        <h1 className="mt-2 text-3xl font-semibold text-gray-900">
          Mis favoritos
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Productos que has guardado para después.
        </p>
      </div>

      <FavoriteGrid />
    </main>
  );
}
