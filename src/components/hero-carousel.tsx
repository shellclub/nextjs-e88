"use client";

import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/content";

export function HeroCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[index];

  return (
    <section className="relative overflow-hidden rounded-2xl shadow-lg ring-1 ring-sky-100">
      <div
        className={`relative min-h-[220px] bg-gradient-to-br px-8 py-10 text-white sm:min-h-[280px] sm:px-12 ${slide.accent}`}
      >
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-medium text-white/85">ประกาศ / ไฮไลต์</p>
          <h2 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {slide.title}
          </h2>
          <p className="mt-3 text-sm text-white/90 sm:text-base">{slide.subtitle}</p>
        </div>
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 right-10 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 bg-slate-900/20 px-4 py-2 backdrop-blur">
        <button
          type="button"
          aria-label="ก่อนหน้า"
          className="rounded-lg px-3 py-1 text-white/90 hover:bg-white/10"
          onClick={() =>
            setIndex((i) => (i - 1 + heroSlides.length) % heroSlides.length)
          }
        >
          ‹
        </button>
        <div className="flex gap-1">
          {heroSlides.map((_, i) => (
            <button
              key={heroSlides[i].id}
              type="button"
              aria-label={`สไลด์ ${i + 1}`}
              className={`h-2 w-2 rounded-full ${i === index ? "bg-white" : "bg-white/40"}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="ถัดไป"
          className="rounded-lg px-3 py-1 text-white/90 hover:bg-white/10"
          onClick={() => setIndex((i) => (i + 1) % heroSlides.length)}
        >
          ›
        </button>
      </div>
    </section>
  );
}
