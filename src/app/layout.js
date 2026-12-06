import { Geist } from "next/font/google";
import "./globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

const SITE_URL = "https://www.royaltouchautodetailing.ca";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Royal Touch Auto Detailing | Interior & Exterior Car Detailing in Toronto",
    template: "%s | Royal Touch Auto Detailing",
  },
  description:
    "Premium interior and exterior car detailing in Toronto & GTA. Deep interior clean, paint-safe exterior wash, protection, and showroom gloss. Mobile & in-shop appointments. Call +1 (647) 932-2928 or book online.",
  keywords: [
    "auto detailing Toronto",
    "car detailing Toronto",
    "interior detailing Toronto",
    "exterior detailing Toronto",
    "mobile detailing Toronto",
    "car wash Toronto",
    "auto spa Toronto",
    "auto detailing GTA",
    "ceramic wax Toronto",
    "Royal Touch Auto Detailing",
  ],
  applicationName: "Royal Touch Auto Detailing",
  authors: [{ name: "Royal Touch Auto Detailing" }],
  creator: "Royal Touch Auto Detailing",
  publisher: "Royal Touch Auto Detailing",
  openGraph: {
    title:
      "Royal Touch Auto Detailing | Interior & Exterior Car Detailing in Toronto",
    description:
      "Showroom-level shine with premium interior & exterior detailing. Serving Toronto & the GTA. Book your detailing session today.",
    url: SITE_URL,
    siteName: "Royal Touch Auto Detailing",
    images: [
      {
        url: "/Images/service3.jpg", // shortcut: not 1200x630, swap in a dedicated OG image when available
        alt: "Royal Touch Auto Detailing — Toronto",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Royal Touch Auto Detailing | Toronto Interior & Exterior Car Detailing",
    description:
      "Premium car detailing in Toronto & GTA. Deep clean, polish and long-lasting protection. Book online today.",
    images: ["/Images/service3.jpg"],
    creator: "@royal_touch.auto.detailing",
  },
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/favicon/favicon.ico",
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
  category: "Automotive",
};

export default function RootLayout({ children }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    name: "Royal Touch Auto Detailing",
    url: SITE_URL,
    image: `${SITE_URL}/Images/service3.jpg`,
    telephone: "+1-647-932-2928",
    areaServed: ["Toronto", "GTA", "Ontario"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Toronto",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    sameAs: [
      "https://www.instagram.com/royal_touch.auto.detailing/",
      "https://www.facebook.com/profile.php?id=61563899468930",
      "https://www.tiktok.com/@smma_lakshpuri",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Royal Touch Auto Detailing",
    url: SITE_URL,
    potentialAction: {
      "@type": "ReserveAction",
      target: `${SITE_URL}/#calendly`,
      result: {
        "@type": "Reservation",
        name: "Detailing Appointment",
      },
    },
  };

  return (
    <html lang="en-CA">
      <head>
        {/* Calendly iframe is the only third-party origin on the page */}
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="preconnect" href="https://assets.calendly.com" />
        {/* JSON-LD: Local Business + WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} font-sans antialiased`}
      >
        {children}
        {/* Vercel Insights and Analytics */}
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
