import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Infinity Salon | Premium Beauty & Bridal Services in Islamabad",
  description: "Experience luxury beauty services at Infinity Salon. Offering premium hair styling, makeup, bridal packages, nail art, facials, and spa treatments across 4 locations in Islamabad. Book your appointment today!",
  keywords: "infinity salon, beauty salon islamabad, bridal makeup, hair styling, nail art, facial, spa, F6 markaz, F11, G11, Bahria Town",
  authors: [{ name: "Infinity Salon" }],
  openGraph: {
    title: "Infinity Salon | Premium Beauty & Bridal Services",
    description: "Transform yourself at Islamabad's premier beauty destination. Expert stylists, luxurious treatments, and unforgettable bridal experiences.",
    type: "website",
    locale: "en_PK",
    siteName: "Infinity Salon",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infinity Salon | Premium Beauty & Bridal Services",
    description: "Transform yourself at Islamabad's premier beauty destination.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#c9a86c" />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
