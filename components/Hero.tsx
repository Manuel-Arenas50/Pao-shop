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
      {/* IMAGEN */}
      <Image
        src={slide.image}
        alt="Colección Pao Shop"
        fill
        priority
        className="object-cover object-center opacity-60 transition-all"
        sizes="100vw"
      />

      {/* CAPA */}
      <div className="absolute inset-0 bg-black/25" />

      {/* CONTENIDO */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <div className="max-w-4xl">
          <p className="mb-5 text-xs font-medium tracking-[0.35em] text-white sm:text-sm">
            {slide.subtitle}
          </p>

          <h1 className="text-5xl font-bold leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl">
            {slide.title}
            <br />
            <span className="font-serif italic">{slide.highlight}</span>
          </h1>

          <p className="mx-auto mt-7 max-w-lg text-sm text-white sm:text-base">
            {slide.description}
          </p>

          <Link
            href="/catalogo"
            className="mt-8 inline-flex items-center rounded-md bg-purple-900 px-7 py-4 text-sm font-semibold text-white transition hover:bg-purple-800"
          >
            VER CATÁLOGO
            <span className="ml-4">→</span>
          </Link>
        </div>
      </div>

      {/* INDICADORES */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index ? "w-8 bg-white" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
