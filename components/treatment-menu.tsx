"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Treatment } from "@/lib/salon-data";
import { Reveal } from "@/components/reveal";

type TreatmentMenuProps = {
  treatments: Treatment[];
};

export function TreatmentMenu({ treatments }: TreatmentMenuProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(treatments.map((treatment) => treatment.category)))],
    [treatments]
  );
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleTreatments =
    activeCategory === "All" ? treatments : treatments.filter((treatment) => treatment.category === activeCategory);

  return (
    <Reveal className="treatment-board">
      <div className="treatment-tabs" aria-label="Treatment categories">
        {categories.map((category) => (
          <button
            className={activeCategory === category ? "is-active" : ""}
            type="button"
            aria-pressed={activeCategory === category}
            key={category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="treatment-list">
        {visibleTreatments.map((treatment) => (
          <article className="treatment-row" key={`${treatment.category}-${treatment.name}`}>
            <div className="treatment-thumb">
              <Image src={treatment.image} alt="" fill sizes="120px" />
            </div>
            <div>
              <span>{treatment.category}</span>
              <h3>{treatment.name}</h3>
              <p>{treatment.description}</p>
            </div>
            <div className="treatment-meta">
              <strong>{treatment.price}</strong>
              <small>{treatment.duration}</small>
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  );
}
