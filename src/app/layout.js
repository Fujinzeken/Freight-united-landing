import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  icons: {
    icon: "/favicon.svg",
  },
  title:
    "Freight United INC — Reliable Trucking & Logistics | Nationwide Freight Services",
  description:
    "Freight United INC offers comprehensive dry van trucking services with safe handling, real-time communication, and coast-to-coast coverage. 120+ trucks, 24/7 GPS tracking, nationwide freight solutions.",
  keywords: [
    "trucking",
    "logistics",
    "freight",
    "dry van",
    "nationwide shipping",
    "Freight United",
    "coast to coast",
    "GPS tracking",
    "cargo transport",
  ],
  openGraph: {
    title: "Freight United INC — Reliable Trucking & Logistics",
    description:
      "Comprehensive dry van trucking services with safe handling, real-time communication, and coast-to-coast coverage.",
    type: "website",
    locale: "en_US",
    siteName: "Freight United INC",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freight United INC — Reliable Trucking & Logistics",
    description:
      "Comprehensive dry van trucking services with safe handling, real-time communication, and coast-to-coast coverage.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TruckingCompany",
              name: "Freight United INC",
              description:
                "Comprehensive dry van trucking services with safe handling, real-time communication, and coast-to-coast coverage.",
              foundingDate: "2018",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1601 Bond St",
                addressLocality: "Naperville",
                addressRegion: "IL",
                postalCode: "60563",
                addressCountry: "US",
              },
              telephone: "(331) 205-8496",
              email: "dispatch@freightunitedinc.com",
              openingHours: "Mo-Su 00:00-23:59",
              areaServed: {
                "@type": "Country",
                name: "United States",
              },
              numberOfEmployees: {
                "@type": "QuantitativeValue",
                value: 120,
                unitText: "trucks",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
