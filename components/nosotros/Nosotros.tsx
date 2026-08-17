import Image from "next/image";
import Link from "next/link";

export const Nosotros = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden bg-purple-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-10 md:grid-cols-2 ">
          <div>
            <h1 className="text-4xl font-serif tracking-tight text-gray-900 md:text-6xl">
              Moda que representa
              <span className="block text-purple-900">tu estilo.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 md:text-lg">
              En Pao Shop creemos que la ropa es una forma de expresar quién
              eres. Seleccionamos prendas pensadas para que encuentres tu propio
              estilo y te sientas increíble con cada elección.
            </p>

            <div className="mt-8">
              <Link
                href="/catalogo"
                className="inline-flex rounded-full bg-purple-900 px-7 py-3 text-sm font-medium text-white transition hover:bg-purple-800"
              >
                Explorar catálogo
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto aspect-3/3 max-w-md overflow-hidden rounded-3xl">
              <Image
                src="/images/nosotros1.jpg"
                alt="Pao Shop"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-800">
            Nuestra historia
          </p>

          <h2 className="mt-3 text-3xl font-semibold text-gray-900 md:text-4xl">
            Más que una tienda de ropa
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-gray-600">
            Pao Shop nace de la pasión por la moda y del deseo de ofrecer una
            experiencia cercana y sencilla al momento de elegir una prenda.
            Queremos que cada persona pueda encontrar piezas que se adapten a su
            personalidad, su estilo y su día a día.
          </p>
        </div>
      </section>

      {/* VALORES */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-800">
              Lo que nos representa
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-gray-900">
              ¿Por qué Pao Shop?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-2xl">
                ✦
              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                Estilo
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Prendas seleccionadas pensando en las tendencias y en diferentes
                estilos.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-2xl">
                ♡
              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                Cercanía
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Queremos que comprar sea una experiencia fácil, cercana y
                agradable.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-2xl">
                ✓
              </div>

              <h3 className="mt-5 text-xl font-semibold text-gray-900">
                Confianza
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                Buscamos ofrecer productos que puedas disfrutar y usar con
                confianza.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-purple-950">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Encuentra tu próximo look
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-purple-100">
            Descubre nuestra selección de prendas y encuentra algo que vaya
            contigo.
          </p>

          <Link
            href="/catalogo"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-purple-900 transition hover:bg-purple-50"
          >
            Ver catálogo
          </Link>
        </div>
      </section>
    </main>
  );
};
