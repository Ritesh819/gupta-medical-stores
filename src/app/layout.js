import localFont from "next/font/local";
import "./globals.css";
import { BUSINESS_INFO } from "@/lib/pharmacyData";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-plus-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://gupta-medical-stores.vercel.app"
  ),
  title: "GUPTA MEDICAL STORES | Trusted Neighbourhood Pharmacy in Tamkuhi Raj",
  description:
    "GUPTA MEDICAL STORES (Master Sahab / Motilal Ji Ka Dwaakhana) on Main Road, beside CHC/Government Hospital, Tamkuhi Raj, Kushinagar, UP – 274407. Rated 4.9/5 with 85 Google reviews. Call 07054152619 for medicine availability and delivery enquiries.",
  keywords: [
    "Gupta Medical Stores",
    "Pharmacy in Tamkuhi Raj",
    "Medical Store Tamkuhi Raj",
    "Master Sahab Dwaakhana",
    "Motilal Ji Ka Dwaakhana",
    "Medicine Delivery Tamkuhi Raj",
    "Pharmacy near CHC Tamkuhi Raj",
    "Kushinagar Pharmacy",
  ],
  openGraph: {
    title: "GUPTA MEDICAL STORES — Your Health Deserves Care You Can Trust",
    description:
      "Neighbourhood pharmacy in Tamkuhi Raj beside CHC/Government Hospital. 4.9/5 Google Rating (85 reviews). Open until 10 PM. Call 07054152619 for medicine availability & delivery enquiries.",
    type: "website",
    locale: "en_IN",
    siteName: "GUPTA MEDICAL STORES",
    images: [
      {
        url: "/images/hero-pharmacy.jpg",
        width: 1200,
        height: 800,
        alt: "GUPTA MEDICAL STORES — Clean neighbourhood pharmacy in Tamkuhi Raj",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GUPTA MEDICAL STORES | Tamkuhi Raj Pharmacy",
    description:
      "Main Road, beside CHC/Government Hospital, Tamkuhi Raj. 4.9/5 Google Rating (85 reviews). Call 07054152619.",
    images: ["/images/hero-pharmacy.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#087A55",
};

export default function RootLayout({ children }) {
  // Structured data strictly using verified provided business facts only
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: BUSINESS_INFO.name,
    alternateName: BUSINESS_INFO.localIdentity,
    telephone: "+91-7054152619",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Main Road, Beside CHC/Government Hospital",
      addressLocality: "Tamkuhi Raj",
      addressRegion: "Uttar Pradesh",
      postalCode: "274407",
      addressCountry: "IN",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "85",
      bestRating: "5",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen bg-[#F7FAF8] text-[#172B24] antialiased selection:bg-[#087A55] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
