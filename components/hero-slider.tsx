"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroSlide } from "@/lib/salon-data";

type HeroSliderProps = {
  slides: HeroSlide[];
};

export function HeroSlider({ slides }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches || slides.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="hero-slider" aria-label="Salon image gallery">
      {slides.map((slide, index) => (
        <Image
          className={`hero-slide ${activeIndex === index ? "is-active" : ""}`}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={index === 0}
          sizes="100vw"
          style={{ objectPosition: slide.objectPosition }}
          aria-hidden={activeIndex !== index}
          key={slide.src}
        />
      ))}
    </div>
  );
}
