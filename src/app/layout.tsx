import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Variable font with an optical-size axis: browsers pick the display cut automatically at large sizes.
const display = Big_Shoulders({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["opsz"],
  adjustFontFallback: false, // no metric overrides exist for this family
});

const serif = Instrument_Serif({
  variable: "--font-serif-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const sans = Instrument_Sans({
  variable: "--font-sans-face",
  subsets: ["latin"],
});

const title = "Batimbo Percussion Magique · Tambours royaux du Burundi · Ottawa";
const description =
  "Groupe de tambours traditionnels burundais basé à Ottawa. Festivals, mariages, galas, écoles et cérémonies, au Canada et à l'international.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://batimbo-percussion.vercel.app"),
  title,
  description,
  keywords: [
    "Batimbo",
    "tambours du Burundi",
    "Burundian drums",
    "ingoma",
    "Ottawa",
    "percussion africaine",
    "African drummers Ottawa",
    "mariage burundais",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "fr_CA",
    alternateLocale: ["en_CA"],
    images: [{ url: "/images/hero-procession.jpg", width: 1280, height: 901, alt: "Batimbo Percussion Magique" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/hero-procession.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#0e0a08",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PerformingGroup",
  name: "Batimbo Percussion Magique",
  alternateName: "Batimbo Percussion Drums",
  description,
  foundingDate: "2001",
  genre: "Traditional Burundian drumming (ingoma)",
  email: "bigdesire87@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Ottawa", addressRegion: "ON", addressCountry: "CA" },
  sameAs: ["https://www.youtube.com/@desirebigirimana3580"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${serif.variable} ${sans.variable}`}>
      <body className="min-h-full">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
