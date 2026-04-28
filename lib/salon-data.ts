export type Service = {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  priceLabel: string;
  duration: string;
  mediaClass: "hair" | "skin" | "bridal" | "spa";
  image: string;
  imageAlt: string;
  highlights: string[];
  idealFor: string[];
};

export type Treatment = {
  category: "Hair" | "Skin" | "Bridal" | "Spa";
  name: string;
  description: string;
  price: string;
  duration: string;
  image: string;
};

export type GalleryItem = {
  title: string;
  category: "Hair" | "Skin" | "Bridal" | "Spa";
  stylist: string;
  caption: string;
  className: string;
  src: string;
  alt: string;
};

export type HeroSlide = {
  src: string;
  alt: string;
  objectPosition: string;
};

export const brand = {
  name: "Veloura Studio",
  eyebrow: "Hair, Skin & Bridal Studio",
  phone: "+1 (555) 019-4888",
  tel: "+15550194888",
  whatsapp: "https://wa.me/15550194888",
  address: "18 Rose Avenue, Suite 4, West Hollywood",
  hours: "Tue-Sun, 10 AM-7 PM",
  rating: "4.8",
  reviewCount: "186",
  transformations: "By appointment",
  offer: "Bridal trials available"
};

export const salonImages = {
  hero: "https://images.unsplash.com/photo-1675034743339-0b0747047727?auto=format&fit=crop&q=80&w=2200",
  hair: "https://images.unsplash.com/photo-1750263147685-1bee1cdb8c44?auto=format&fit=crop&q=80&w=1600",
  skin: "https://images.unsplash.com/photo-1706795034830-de41aee06afa?auto=format&fit=crop&q=80&w=1600",
  bridal: "https://images.unsplash.com/photo-1773688199710-040ad7ddac18?auto=format&fit=crop&q=80&w=1600",
  spa: "https://images.unsplash.com/photo-1757689373248-a6cd07328ba5?auto=format&fit=crop&q=80&w=1600"
};

export const heroSlides: HeroSlide[] = [
  {
    src: salonImages.hero,
    alt: "Real salon interior with styling mirrors and a client appointment",
    objectPosition: "center"
  },
  {
    src: salonImages.hair,
    alt: "Stylist and client consulting at a salon mirror before hair styling",
    objectPosition: "center"
  },
  {
    src: salonImages.bridal,
    alt: "Bride having makeup applied by a makeup artist",
    objectPosition: "center"
  },
  {
    src: salonImages.skin,
    alt: "Client receiving a real spa facial massage",
    objectPosition: "center"
  }
];

export const services: Service[] = [
  {
    slug: "gloss-style-ritual",
    category: "Hair",
    title: "Gloss & Style Ritual",
    shortDescription: "A polished wash and style for soft movement, shine, and an event-ready finish.",
    longDescription:
      "A relaxed styling appointment for clients who want clean shape, soft movement, and a finish that still feels like their own hair.",
    price: 85,
    priceLabel: "$85-$110",
    duration: "60 min",
    mediaClass: "hair",
    image: salonImages.hair,
    imageAlt: "Client consulting with a stylist at a salon station before a hair appointment",
    highlights: ["Consultation before styling", "Gloss-enhancing cleanse", "Soft wave or sleek finish", "Heat protection"],
    idealFor: ["Dinner plans", "Events", "A polished weekly reset"]
  },
  {
    slug: "rose-quartz-facial",
    category: "Skin",
    title: "Rose Quartz Facial",
    shortDescription: "A quiet facial focused on hydration, gentle massage, and a fresh-looking finish.",
    longDescription:
      "A gentle skin appointment for days when your face feels tired, tight, or uneven and you want a calm, healthy glow.",
    price: 120,
    priceLabel: "$120-$155",
    duration: "75 min",
    mediaClass: "skin",
    image: salonImages.skin,
    imageAlt: "Real spa facial massage with a client resting on a treatment table",
    highlights: ["Barrier-friendly cleanse", "Rose quartz massage", "Custom mask", "Aftercare notes"],
    idealFor: ["Pre-event skin", "Dryness", "Sensitive skin"]
  },
  {
    slug: "bridal-luxe-package",
    category: "Bridal",
    title: "Bridal Luxe Package",
    shortDescription: "A calm wedding-morning plan with trial notes, hair, makeup, and touch-up support.",
    longDescription:
      "A bridal appointment built around a real timeline, reference photos, skin comfort, and a look that still feels like you.",
    price: 420,
    priceLabel: "$420-$620",
    duration: "3.5 hr",
    mediaClass: "bridal",
    image: salonImages.bridal,
    imageAlt: "Bride having makeup applied by a makeup artist before a wedding",
    highlights: ["Trial appointment", "Timeline planning", "Hair and makeup", "Touch-up kit"],
    idealFor: ["Wedding mornings", "Engagement photos", "Reception looks"]
  },
  {
    slug: "velvet-renewal-spa",
    category: "Spa",
    title: "Velvet Renewal Spa",
    shortDescription: "A slow reset with warm towels, aromatherapy, body polish, and scalp massage.",
    longDescription:
      "A restorative appointment for clients who want to slow down, reset their body, and leave feeling softer and lighter.",
    price: 150,
    priceLabel: "$150-$190",
    duration: "90 min",
    mediaClass: "spa",
    image: salonImages.spa,
    imageAlt: "Spa facial treatment with towels and gloved hands in a treatment room",
    highlights: ["Aromatherapy welcome", "Scalp massage", "Body polish", "Warm towel finish"],
    idealFor: ["Reset days", "Gift appointments", "Quiet recovery"]
  }
];

export const treatments: Treatment[] = [
  {
    category: "Hair",
    name: "Soft Wave Finish",
    description: "A wash, prep, and loose wave style for dinner plans, photos, or a polished reset.",
    price: "$85-$110",
    duration: "60 min",
    image: salonImages.hair
  },
  {
    category: "Hair",
    name: "Gloss Blowout",
    description: "Smooth volume, light movement, and a clean finish without the heavy salon feel.",
    price: "$95-$125",
    duration: "70 min",
    image: salonImages.hair
  },
  {
    category: "Skin",
    name: "Rose Quartz Facial",
    description: "Gentle cleanse, massage, custom mask, and simple aftercare notes.",
    price: "$120-$155",
    duration: "75 min",
    image: salonImages.skin
  },
  {
    category: "Skin",
    name: "Pre-Event Skin Prep",
    description: "A calm hydration-focused facial for makeup days, photos, or travel recovery.",
    price: "$135-$165",
    duration: "80 min",
    image: salonImages.skin
  },
  {
    category: "Bridal",
    name: "Bridal Trial",
    description: "Reference review, skin notes, hair direction, and a wearable test look.",
    price: "$210-$280",
    duration: "2 hr",
    image: salonImages.bridal
  },
  {
    category: "Bridal",
    name: "Wedding Morning",
    description: "Hair, makeup, final touch-ups, and a calm schedule for the day.",
    price: "$420-$620",
    duration: "3.5 hr",
    image: salonImages.bridal
  },
  {
    category: "Spa",
    name: "Velvet Renewal",
    description: "Warm towels, aromatherapy, scalp massage, and a slow body polish.",
    price: "$150-$190",
    duration: "90 min",
    image: salonImages.spa
  },
  {
    category: "Spa",
    name: "Quiet Recovery",
    description: "A softer reset for tired skin, shoulders, scalp, and nervous-system calm.",
    price: "$165-$210",
    duration: "100 min",
    image: salonImages.spa
  }
];

export const trustItems = [
  "4.8 from 186 reviews",
  "Private appointment slots",
  "Clean tools for every client",
  "Exact pricing shown"
];

export const reasons = [
  {
    label: "01",
    title: "Appointments are not rushed",
    description: "Each booking includes time to talk through references, hair texture, skin needs, and the plan for the day."
  },
  {
    label: "02",
    title: "Products are chosen case by case",
    description: "We keep the edit small and use formulas based on finish, comfort, and how your skin or hair usually behaves."
  },
  {
    label: "03",
    title: "A quieter studio setting",
    description: "Private suites, soft lighting, fresh tools, and enough space to settle in before the service starts."
  }
];

export const galleryItems: GalleryItem[] = [
  {
    title: "Signature blowout",
    category: "Hair",
    stylist: "Elena",
    caption: "Signature blowout by Elena",
    className: "gallery-large",
    src: salonImages.hair,
    alt: "Client and stylist talking beside a salon mirror before hair styling"
  },
  {
    title: "Skin ritual",
    category: "Skin",
    stylist: "Mira",
    caption: "Rose Quartz Facial by Mira",
    className: "gallery-crop-one",
    src: salonImages.skin,
    alt: "Client receiving a real facial massage in a spa treatment room"
  },
  {
    title: "Bridal prep",
    category: "Bridal",
    stylist: "Sofia",
    caption: "Bridal soft glam by Sofia",
    className: "gallery-crop-two",
    src: salonImages.bridal,
    alt: "Makeup artist applying bridal makeup to a bride"
  },
  {
    title: "Spa renewal",
    category: "Skin",
    stylist: "Mira",
    caption: "Velvet renewal skin ritual by Mira",
    className: "gallery-crop-three",
    src: salonImages.spa,
    alt: "Close-up of a towel spa facial treatment"
  }
];

export const testimonials = [
  {
    quote: "My bridal makeup lasted through the entire night and still looked soft in every photo.",
    name: "Ariana",
    initial: "A",
    rating: 5,
    service: "Bridal Luxe",
    detail: "11-hour wear"
  },
  {
    quote: "The facial was peaceful, spotless, and my skin looked bright before I even left.",
    name: "Maya",
    initial: "M",
    rating: 5,
    service: "Rose Quartz Facial",
    detail: "Pre-event glow"
  },
  {
    quote: "The team understood exactly how to make my hair look expensive without overdoing it.",
    name: "Leah",
    initial: "L",
    rating: 5,
    service: "Gloss & Style",
    detail: "Most booked"
  }
];

export const results = [
  {
    title: "Soft waves, less effort",
    before: "Hair felt flat and needed polish before dinner",
    after: "Loose waves, smoother ends, and a lighter finish",
    image: salonImages.hair,
    metric: "60 min"
  },
  {
    title: "Hydrated skin before photos",
    before: "Skin felt tight and a little dull",
    after: "Calmer texture and a fresher surface glow",
    image: salonImages.skin,
    metric: "75 min"
  },
  {
    title: "Bridal look with room to breathe",
    before: "Trial notes, sensitive skin, long ceremony day",
    after: "Soft glam that held without feeling heavy",
    image: salonImages.bridal,
    metric: "3.5 hr"
  }
];

export const artists = [
  {
    name: "Elena Rose",
    role: "Hair Artist",
    specialty: "Gloss waves, dimensional styling, event hair",
    specialties: ["Bridal Hair", "Colour", "Blowouts"],
    stat: "Soft waves and finish work",
    initials: "ER",
    instagram: "https://www.instagram.com/"
  },
  {
    name: "Mira Vale",
    role: "Skin Specialist",
    specialty: "Barrier-friendly facials, massage, pre-event glow",
    specialties: ["Facials", "Skin Prep", "Massage"],
    stat: "Barrier-friendly facials",
    initials: "MV",
    instagram: "https://www.instagram.com/"
  },
  {
    name: "Sofia Lane",
    role: "Bridal Artist",
    specialty: "Soft glam, HD makeup, romantic bridal hair",
    specialties: ["Soft Glam", "Bridal Hair", "HD Makeup"],
    stat: "Trial-led bridal planning",
    initials: "SL",
    instagram: "https://www.instagram.com/"
  }
];

export const bookingSteps = [
  {
    step: "01",
    title: "Choose your ritual",
    description: "Pick a service or package with clear pricing before we confirm your time."
  },
  {
    step: "02",
    title: "Share your timing",
    description: "Tell us the date, occasion, and any beauty goals."
  },
  {
    step: "03",
    title: "Concierge confirmation",
    description: "We confirm availability by phone or WhatsApp before your visit."
  }
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
