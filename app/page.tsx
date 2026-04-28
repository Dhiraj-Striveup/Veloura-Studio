import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { HeroSlider } from "@/components/hero-slider";
import { IntroLoader } from "@/components/intro-loader";
import { MobileNav } from "@/components/mobile-nav";
import { PortfolioShowcase } from "@/components/portfolio-showcase";
import { Reveal } from "@/components/reveal";
import { TreatmentMenu } from "@/components/treatment-menu";
import {
  bookingSteps,
  brand,
  galleryItems,
  heroSlides,
  reasons,
  salonImages,
  services,
  testimonials,
  treatments
} from "@/lib/salon-data";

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
      <IntroLoader />
      <a className="skip-link" href="#booking">
        Skip to booking
      </a>

      <header className="site-header" aria-label="Primary navigation">
        <nav className="nav">
          <Link className="brand" href="#top" aria-label="Veloura Studio home">
            {/* <span className="brand-mark">V</span> */}
            <span>
              <strong>Veloura</strong>
              <strong>Studio</strong>
            </span>
          </Link>

          <MobileNav />

          <Link className="btn btn-primary nav-cta" href="#booking">
            <CalendarIcon />
            Book appointment
          </Link>
        </nav>
      </header>

      <main id="top">
        <section className="editorial-hero" aria-labelledby="hero-title">
          <HeroSlider slides={heroSlides} />
          <div className="editorial-hero-overlay" />

          <Reveal className="editorial-hero-copy">
            <p className="eyebrow">{brand.eyebrow}</p>
            <h1 id="hero-title">
              Veloura <span>Studio</span>
            </h1>
            <p className="hero-copy">
              Bespoke hair, skin, bridal, and spa rituals in a calm private studio, designed around comfort, health, and a finish that still feels like you.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="#booking">
                <CalendarIcon />
                Book appointment
              </Link>
              <Link className="btn btn-ghost" href="#treatments">
                View treatments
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
            </div>
          </Reveal>
        </section>

        <section className="section feature-strip" aria-label="Veloura experience highlights">
          <Reveal className="feature-card feature-card-large">
            <Image src={salonImages.skin} alt="Client receiving a real spa facial massage" fill sizes="(max-width: 980px) 100vw, 45vw" />
            <h2>Focused on health</h2>
          </Reveal>
          <Reveal className="feature-card">
            <Image src={salonImages.hair} alt="Stylist and client consulting in a salon mirror" fill sizes="(max-width: 980px) 50vw, 25vw" />
            <h2>Always treated with love & care</h2>
          </Reveal>
          <Reveal className="feature-card">
            <Image src={salonImages.bridal} alt="Bride having makeup applied by a makeup artist" fill sizes="(max-width: 980px) 50vw, 25vw" />
            <h2>A unique experience worth remembering</h2>
          </Reveal>
        </section>

        <section className="section studio-intro" aria-labelledby="approach-title">
          <Reveal>
            <p className="eyebrow">A newly polished approach</p>
            <h2 id="approach-title">Reinventing the salon experience.</h2>
          </Reveal>
          <Reveal>
            <p>
              Veloura is built for unrushed appointments, thoughtful product choices, and quietly luxurious results. Every visit begins with a conversation and ends with practical aftercare.
            </p>
          </Reveal>
        </section>

        <section className="section treatments-section" id="treatments" aria-labelledby="treatments-title">
          <Reveal className="section-heading">
            <p className="eyebrow">Treatments</p>
            <h2 id="treatments-title">Clear rituals, transparent pricing.</h2>
            <p>Select a focused treatment or a full beauty plan. We confirm the exact timing and artist fit before your visit.</p>
          </Reveal>

          <TreatmentMenu treatments={treatments} />
        </section>

        <section className="section split-section" id="salon" aria-labelledby="salon-title">
          <Reveal className="offer-panel">
            <p className="eyebrow">The salon</p>
            <h2 id="salon-title">A private studio for softer, healthier beauty days.</h2>
            <p>Clean tools, quiet suites, warm towels, and enough time to settle in before the service begins.</p>
            <Link className="btn btn-primary" href="#gallery">
              See the finish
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
            <p>References for the finish clients usually ask us to keep: clean, soft, wearable, and photo-ready without feeling overdone.</p>
          </Reveal>

          <PortfolioShowcase items={galleryItems} />
        </section>

        <section className="section location-section" id="contact" aria-labelledby="location-title">
          <Reveal className="location-image">
            <Image src={salonImages.hero} alt="Real salon interior with styling mirrors and clients" fill sizes="(max-width: 980px) 100vw, 50vw" />
          </Reveal>
          <Reveal className="location-copy">
            <p className="eyebrow">Location</p>
            <h2 id="location-title">Visit the studio.</h2>
            <address>
              {brand.address}
              <br />
              {brand.hours}
            </address>
            <div className="location-actions">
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
            <h2 id="process-title">Book now, confirm calmly.</h2>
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
            <h2 id="booking-title">Your appointment starts here.</h2>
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
          <Link href="#treatments">Treatments</Link>
          <Link href="#salon">The Salon</Link>
          <Link href="#gallery">Portfolio</Link>
          <Link href="#booking">Check Availability</Link>
        </div>
      </footer>

      <Link className="mobile-booking" href="#booking">
        <CalendarIcon />
        Book appointment
      </Link>
    </>
  );
}
