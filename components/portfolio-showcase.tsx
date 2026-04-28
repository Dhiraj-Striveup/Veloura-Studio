"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/lib/salon-data";
import { Reveal } from "@/components/reveal";

type PortfolioShowcaseProps = {
  items: GalleryItem[];
};

const filters = ["All", "Hair", "Skin", "Bridal"] as const;

export function PortfolioShowcase({ items }: PortfolioShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");

  const visibleItems = activeFilter === "All" ? items : items.filter((item) => item.category === activeFilter);

  return (
    <>
      <Reveal className="portfolio-tabs" aria-label="Filter portfolio by service">
        {filters.map((filter) => (
          <button
            className={activeFilter === filter ? "is-active" : ""}
            type="button"
            aria-pressed={activeFilter === filter}
            key={filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </Reveal>

      <Reveal className="gallery-grid">
        {visibleItems.map((item) => (
          <figure className={`gallery-item ${item.className}`} key={item.title}>
            <Image src={item.src} alt={item.alt} fill sizes="(max-width: 680px) 100vw, 50vw" />
            <figcaption>
              <span>{item.category}</span>
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </Reveal>
    </>
  );
}
