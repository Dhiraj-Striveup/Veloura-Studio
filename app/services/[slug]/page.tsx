import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/reveal";
import { brand, getServiceBySlug, services } from "@/lib/salon-data";

type ServicePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return {
      title: "Service Not Found"
    };
  }

  return {
    title: service.title,
    description: service.longDescription,
    openGraph: {
      title: `${service.title} | ${brand.name}`,
      description: service.longDescription,
      images: [service.image]
    }
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug);

  if (!service) notFound();

  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <>
      <header className="site-header" aria-label="Service navigation">
        <nav className="nav service-nav">
          <Link className="brand" href="/" aria-label="Veloura Studio home">
            <span className="brand-mark">V</span>
            <span>
              <strong>Veloura</strong>
              <small>Studio</small>
            </span>
          </Link>
          <div className="nav-menu service-nav-menu">
            <Link href="/#treatments">Treatments</Link>
            <Link href="/#salon">The Salon</Link>
            <Link href="/#gallery">Gallery</Link>
            <Link href="/#faq">FAQ</Link>
            <Link href="/#booking">Book</Link>
          </div>
          <Link className="btn btn-primary nav-cta" href="#booking">
            Book Appointment
          </Link>
        </nav>
      </header>

      <main>
        <section className="service-hero">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="100vw"
          />
          <div className="service-hero-overlay" />
          <Reveal className="service-hero-content">
            <Link className="back-link" href="/#treatments">
              Back to treatments
            </Link>
            <p className="eyebrow">{service.category}</p>
            <h1>{service.title}</h1>
            <p>{service.longDescription}</p>
            <div className="service-meta">
              <span>{service.priceLabel}</span>
              <span>{service.duration}</span>
              <span>{brand.rating} rated</span>
            </div>
            <Link className="btn btn-primary" href="#booking">
              Book This Service
            </Link>
          </Reveal>
        </section>

        <section className="section service-detail-grid">
          <Reveal className="detail-panel">
            <p className="eyebrow">What Is Included</p>
            <h2>A polished ritual from start to finish.</h2>
            <div className="pill-list">
              {service.highlights.map((highlight) => (
                <span key={highlight}>{highlight}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="detail-panel muted-panel">
            <p className="eyebrow">Best For</p>
            <h2>Designed around real moments.</h2>
            <div className="pill-list">
              {service.idealFor.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="section booking-section" id="booking" aria-labelledby="service-booking-title">
          <Reveal className="booking-copy">
            <p className="eyebrow">Reserve {service.category}</p>
            <h2 id="service-booking-title">Let us tailor your appointment.</h2>
            <p>
              Submit your preferred time and notes. Our concierge will confirm availability, artist fit, and any
              preparation details.
            </p>
          </Reveal>

          <BookingForm services={services} selectedService={service.title} />
        </section>

        <section className="section related-section" aria-labelledby="related-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Explore More</p>
            <h2 id="related-title">Complete the Veloura experience.</h2>
          </Reveal>
          <div className="services-grid related-grid">
            {relatedServices.map((item) => (
              <Reveal as="article" className="service-card" key={item.slug}>
                <div className={`service-media ${item.mediaClass}`}>
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 980px) 50vw, 25vw" />
                </div>
                <div className="service-body">
                  <p className="service-kicker">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>{item.shortDescription}</p>
                  <div className="price-row">
                    <span>{item.priceLabel}</span>
                    <Link href={`/services/${item.slug}`}>Explore</Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
