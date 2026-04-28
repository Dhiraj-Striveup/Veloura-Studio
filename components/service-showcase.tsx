"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Service } from "@/lib/salon-data";
import { Reveal } from "@/components/reveal";

type ServiceShowcaseProps = {
  services: Service[];
};

export function ServiceShowcase({ services }: ServiceShowcaseProps) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(services.map((service) => service.category)))], [services]);
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleServices =
    activeCategory === "All" ? services : services.filter((service) => service.category === activeCategory);

  return (
    <>
      <Reveal className="service-toolbar" aria-label="Filter services by category">
        {categories.map((category) => (
          <button
            className={activeCategory === category ? "is-active" : ""}
            type="button"
            key={category}
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </Reveal>

      <div className="services-grid">
        {visibleServices.map((service) => (
          <Reveal as="article" className="service-card" key={service.slug}>
            <div className={`service-media ${service.mediaClass}`}>
              <Image src={service.image} alt={service.imageAlt} fill sizes="(max-width: 980px) 50vw, 25vw" />
              {service.category === "Bridal" ? <span className="service-badge">Trials open</span> : null}
              {service.price <= 100 ? <span className="service-badge subtle-badge">Popular</span> : null}
            </div>
            <div className="service-body">
              <p className="service-kicker">{service.category}</p>
              <h3>{service.title}</h3>
              <p>{service.shortDescription}</p>
              <div className="service-card-meta">
                <span>{service.duration}</span>
                <span>{service.priceLabel}</span>
              </div>
              <div className="price-row">
                <span>{service.priceLabel}</span>
                <Link href="#booking">Book this service</Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}
