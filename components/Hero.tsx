"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/Estante.jpeg",
    subtitle: "NUEVA COLECCIÓN",
    title: "Descubre tu",
    highlight: "mejor versión",
    description: "Looks que te acompañan en cada momento.",
  },
  {
    image: "/images/Estante2.jpg",
    subtitle: "NUEVA TEMPORADA",
    title: "Encuentra tu",
    highlight: "propio estilo",
    description: "Prendas para expresar quién eres.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="relative h-[calc(100dvh-68px)] min-h-130 overflow-hidden">
      {/* IMÁGENES */}
      <div className="absolute inset-0">
        {slides.map((item, index) => (
          <Image
            key={item.image}
            src={item.image}
            alt="Colección Pao Shop"
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover object-center transition-all duration-1000 ease-in-out ${
              currentSlide === index
                ? "scale-105 opacity-60"
                : "scale-100 opacity-0"
            }`}
          />
        ))}
      </div>

      {/* CAPA OSCURA */}
      <div className="absolute inset-0 bg-black/25" />

      {/* CONTENIDO */}
      <div
        key={currentSlide}
        className="relative z-10 flex h-full items-center justify-center px-6 text-center"
      >
        <div className="max-w-4xl">
          {/* SUBTÍTULO */}
          <p className="animate-[fadeUp_0.8s_ease-out] mb-5 text-xs font-medium tracking-[0.35em] text-white sm:text-sm">
            {slide.subtitle}
          </p>

          {/* TÍTULO */}
          <h1 className="animate-[fadeUp_0.8s_ease-out_0.1s_both] text-5xl font-bold leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {slide.title}
            <br />
            <span className="font-serif italic">{slide.highlight}</span>
          </h1>

          {/* DESCRIPCIÓN */}
          <p className="animate-[fadeUp_0.8s_ease-out_0.2s_both] mx-auto mt-7 max-w-lg text-sm text-white sm:text-base">
            {slide.description}
          </p>

          {/* BOTÓN */}
          <Link
            href="/catalogo"
            className="animate-[fadeUp_0.8s_ease-out_0.3s_both] mt-8 inline-flex items-center rounded-md bg-purple-900 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-purple-800 hover:shadow-lg"
          >
            VER CATÁLOGO
            <span className="ml-4 transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>

      {/* INDICADORES */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir a la diapositiva ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              currentSlide === index
                ? "w-8 bg-white"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
