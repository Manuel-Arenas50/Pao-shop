"use client";

import { Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { GiColombia } from "react-icons/gi";

export default function Contacto() {
  const [enviado, setEnviado] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setEnviado(true);
  }

  return (
    <main className="min-h-screen bg-white">
      {/* HERO */}
      <section className="bg-purple-50">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center md:py-20">
          <h1 className="mt-3 text-4xl font-semibold text-purple-900 md:text-5xl">
            Contáctanos
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600">
            ¿Tienes alguna pregunta sobre nuestros productos? Estamos aquí para
            ayudarte.
          </p>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          {/* INFORMACIÓN */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-800">
              Hablemos
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-gray-900 md:text-4xl">
              Estamos para ayudarte
            </h2>

            <p className="mt-5 max-w-lg leading-7 text-gray-600">
              Si quieres conocer más sobre una prenda, consultar disponibilidad
              o simplemente tienes alguna pregunta, puedes comunicarte con
              nosotros.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100">
                  <FaWhatsapp size={18} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">WhatsApp</h3>

                  <p className=" flex gap-1 items-center mt-1 text-gray-600">
                    <GiColombia /> +57 3129982391
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100">
                  <Mail size={18} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Correo electrónico
                  </h3>

                  <p className="mt-1 text-gray-600">PaoShop2026@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100">
                  <MapPin />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">Ubicación</h3>

                  <p className="mt-1 text-gray-600">Medellín, Colombia</p>
                </div>
              </div>
            </div>
          </div>

          {/* FORMULARIO */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              Envíanos un mensaje
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Completa el formulario y nos pondremos en contacto contigo.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="nombre"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Nombre
                </label>

                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Correo electrónico
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div>
                <label
                  htmlFor="telefono"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Teléfono
                </label>

                <input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  placeholder="300 000 0000"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Mensaje
                </label>

                <textarea
                  id="mensaje"
                  name="mensaje"
                  required
                  rows={5}
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-purple-900 px-6 py-3 font-medium text-white transition hover:bg-purple-800"
              >
                Enviar mensaje
              </button>

              {enviado && (
                <p className="rounded-xl bg-green-50 p-3 text-center text-sm text-green-700">
                  ¡Mensaje enviado correctamente!
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* WHATSAPP */}
      <section className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-5xl px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold text-gray-900">
            ¿Prefieres hablar directamente?
          </h2>

          <p className="mt-3 text-gray-600">
            Escríbenos por WhatsApp y te ayudaremos lo antes posible.
          </p>

          <a
            href="https://wa.me/573000000000"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex rounded-full bg-purple-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-purple-800"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
