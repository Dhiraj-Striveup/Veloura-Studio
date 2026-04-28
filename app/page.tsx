import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { MobileNav } from "@/components/mobile-nav";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { Reveal } from "@/components/reveal";
import { ServiceShowcase } from "@/components/service-showcase";
import {
  artists,
  bookingSteps,
  brand,
  galleryItems,
  reasons,
  results,
  services,
  testimonials,
  trustItems
} from "@/lib/salon-data";

const heroImage = "/assets/veloura-salon-hero.png";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 2v4M16 2v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.91.33 1.79.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6.25 6.25l1.29-1.29a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.63.63A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 21l1.5-4.5A8.5 8.5 0 1 1 8 20.2L3 21Z" />
      <path d="M8.5 8.5c.6 2.2 2.8 4.4 5 5l1.4-1.2c.3-.2.7-.3 1-.1l2 .9" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0Z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <svg className={index < rating ? "is-filled" : ""} viewBox="0 0 24 24" aria-hidden="true" key={index}>
          <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
        </svg>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#booking">
        Skip to booking
      </a>

      <header className="site-header" aria-label="Primary navigation">
        <nav className="nav">
          <Link className="brand" href="#top" aria-label="Veloura Studio home">
            <span className="brand-mark">V</span>
            <span>
              <strong>Veloura</strong>
              <small>Studio</small>
            </span>
          </Link>

          <MobileNav />

          <Link className="btn btn-primary nav-cta" href="#booking">
            <CalendarIcon />
            Check Availability
          </Link>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src={heroImage}
            alt="Premium rose gold salon suite with glossy brunette hair styling"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero-overlay" />
          <Reveal className="hero-content">
            <p className="eyebrow">{brand.eyebrow}</p>
            <h1 id="hero-title">
              Veloura <em>Studio</em>
            </h1>
            <p className="hero-copy">
              Bespoke hair, skin, and bridal styling - by appointment, never rushed.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="#booking">
                <CalendarIcon />
                Check Availability
              </Link>
              <Link className="btn btn-ghost" href="#services">
                View Services
              </Link>
            </div>
            <div className="hero-proof" aria-label="Salon highlights">
              <span>
                <strong>{brand.rating}</strong> client rating
              </span>
              <span>
                <strong>{brand.reviewCount}</strong> reviews
              </span>
              <span>
                <strong>{brand.transformations}</strong>
              </span>
              <span>
                <strong>Trials</strong> available
              </span>
            </div>
          </Reveal>
        </section>

        <Reveal as="section" className="trust-band" aria-label="Trust highlights">
          {trustItems.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </Reveal>

        <section className="section services-section" id="services" aria-labelledby="services-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Signature Services</p>
            <h2 id="services-title">Services with clear timing and honest pricing.</h2>
            <p>Choose the appointment that matches the day you are planning. We can refine the details gently when we confirm your time.</p>
          </Reveal>

          <ServiceShowcase services={services} />
        </section>

        <section className="section split-section">
          <Reveal className="offer-panel">
            <p className="eyebrow">Limited Offer</p>
            <h2>Bridal trials are open for late spring dates.</h2>
            <p>Send your date, venue timing, and reference photos. We will suggest a practical trial window before the final booking.</p>
            <Link className="btn btn-primary" href="#booking">
              Ask About Bridal
            </Link>
          </Reveal>

          <Reveal className="why-list" aria-label="Why choose Veloura Studio">
            {reasons.map((reason) => (
              <div key={reason.label}>
                <span>{reason.label}</span>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </Reveal>
        </section>

        <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Portfolio</p>
            <h2 id="gallery-title">A quieter kind of polish.</h2>
            <p>Hair, skin, bridal, and spa references for the finish clients usually ask us to keep: clean, soft, and wearable.</p>
          </Reveal>

          <PortfolioShowcase items={galleryItems} />
        </section>

        <section className="section results-section" aria-labelledby="results-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Results</p>
            <h2 id="results-title">What clients usually come in asking for.</h2>
            <p>Not dramatic makeovers. Just real appointment goals, calmer finishes, and a clear plan before you sit down.</p>
          </Reveal>

          <div className="results-grid">
            {results.map((result) => (
              <Reveal as="article" className="result-card" key={result.title}>
                <div className="result-image">
                  <Image src={result.image} alt={result.title} fill sizes="(max-width: 980px) 100vw, 33vw" />
                  <span>{result.metric}</span>
                </div>
                <div className="result-copy">
                  <h3>{result.title}</h3>
                  <div>
                    <span>Before</span>
                    <p>{result.before}</p>
                  </div>
                  <div>
                    <span>After</span>
                    <p>{result.after}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section artists-section" aria-labelledby="artists-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Artists</p>
            <h2 id="artists-title">Small team, specific hands.</h2>
            <p>Each artist has a lane, so your booking is matched to the kind of finish you actually want.</p>
          </Reveal>

          <div className="artists-grid">
            {artists.map((artist) => (
              <Reveal as="article" className="artist-card" key={artist.name}>
                <div className="artist-avatar">{artist.initials}</div>
                <div className="artist-copy">
                  <p>{artist.role}</p>
                  <h3>{artist.name}</h3>
                  <div className="specialty-tags" aria-label={`${artist.name} specialties`}>
                    {artist.specialties.map((specialty) => (
                      <span key={specialty}>{specialty}</span>
                    ))}
                  </div>
                  <small>{artist.specialty}</small>
                </div>
                <a className="instagram-link" href={artist.instagram} aria-label={`${artist.name} on Instagram`}>
                  <InstagramIcon />
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section reviews-section" id="reviews" aria-labelledby="reviews-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Client Love</p>
            <h2 id="reviews-title">Notes from recent appointments.</h2>
            <p>{brand.rating}/5 from {brand.reviewCount} clients across bridal, hair, skin, and spa bookings.</p>
          </Reveal>

          <div className="reviews-grid">
            {testimonials.map((testimonial) => (
              <Reveal as="article" className="review-card" key={testimonial.name}>
                <StarRating rating={testimonial.rating} />
                <p>&quot;{testimonial.quote}&quot;</p>
                <div className="reviewer">
                  <span className="review-avatar" aria-hidden="true">{testimonial.initial}</span>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.service}</span>
                    <small>{testimonial.detail}</small>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* <Reveal className="reviews-link-wrap">
            <a className="reviews-link" href="https://www.google.com/search?q=Veloura+Studio+reviews">
              See all reviews on Google
            </a>
          </Reveal> */}
        </section>

        <section className="section process-section" aria-labelledby="process-title">
          <Reveal className="section-heading">
            <p className="eyebrow">How Booking Works</p>
            <h2 id="process-title">No guessing, no pressure.</h2>
            <p>Your form is a request, not a locked appointment. We confirm the final time and artist fit with you first.</p>
          </Reveal>

          <div className="process-grid">
            {bookingSteps.map((item) => (
              <Reveal as="article" className="process-card" key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="section faq-section" id="faq" aria-labelledby="faq-title">
          <Reveal className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title">A few quiet details before you book.</h2>
          </Reveal>

          <div className="faq-grid">
            <Reveal as="article" className="faq-item">
              <h3>Can I adjust my service after requesting?</h3>
              <p>Yes. Your request starts the conversation, and we confirm the right artist, timing, and final service before your visit.</p>
            </Reveal>
            <Reveal as="article" className="faq-item">
              <h3>Do bridal bookings need a trial?</h3>
              <p>We recommend one when timing allows. It gives your artist room to refine hair, skin comfort, and photo-ready details.</p>
            </Reveal>
            <Reveal as="article" className="faq-item">
              <h3>What if my plans change?</h3>
              <p>You can cancel or move your appointment free of charge up to 24 hours before your confirmed time.</p>
            </Reveal>
          </div>
        </section>

        <section className="section booking-section" id="booking" aria-labelledby="booking-title">
          <Reveal className="booking-copy">
            <p className="eyebrow">Book Your Visit</p>
            <h2 id="booking-title">Your glow appointment starts here.</h2>
            <p>
              Tell us what you are planning and a Veloura concierge will confirm the best artist, service length,
              and available time. No payment is required to request an appointment.
            </p>
            <div className="contact-actions">
              <a href={`tel:${brand.tel}`}>
                <PhoneIcon />
                {brand.phone}
              </a>
              <a href={brand.whatsapp}>
                <ChatIcon />
                WhatsApp
              </a>
            </div>
          </Reveal>

          <BookingForm services={services} />
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <strong>{brand.name}</strong>
          <p>Luxury salon, skin, makeup, and spa experiences in a calm private studio.</p>
        </div>
        <div>
          <h3>Visit</h3>
          <p>{brand.address}</p>
          <p>{brand.hours}</p>
        </div>
        <div>
          <h3>Contact</h3>
          <a href={`tel:${brand.tel}`}>{brand.phone}</a>
          <a href={brand.whatsapp}>WhatsApp concierge</a>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="#services">Services</Link>
          <Link href="#gallery">Portfolio</Link>
          <Link href="#booking">Check Availability</Link>
        </div>
      </footer>

      <Link className="mobile-booking" href="#booking">
        <CalendarIcon />
        Check Availability
      </Link>
    </>
  );
}
