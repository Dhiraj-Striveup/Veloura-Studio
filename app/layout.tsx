import type { Metadata } from "next";
import { Inter, Playfair_Display, Sora } from "next/font/google";
import { salonImages } from "@/lib/salon-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "600", "700"]
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  weight: ["300", "400", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://veloura-studio.example"),
  title: {
    default: "Veloura Studio | Luxury Salon & Beauty Lounge",
    template: "%s | Veloura Studio"
  },
  description:
    "Veloura Studio is a luxury salon and beauty lounge for hair, skin, makeup, spa rituals, and bridal styling.",
  openGraph: {
    title: "Veloura Studio",
    description: "Luxury salon, skin, makeup, and spa rituals in a calm rose-gold studio.",
    images: [salonImages.hero]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
