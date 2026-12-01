import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY_INFO } from "@/data/charcoal-data";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StructuredData } from "@/components/StructuredData";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default: `${COMPANY_INFO.shortName} (BTP) — Suplier Arang Batok Kelapa, Kelapa, & Kopra Makassar`,
    template: `%s | ${COMPANY_INFO.shortName} (BTP)`,
  },
  description:
    "Perusahaan lokal Makassar yang bergerak sebagai suplier komoditas hasil kelapa: arang batok kelapa, kelapa industri, dan kopra untuk kebutuhan pabrik-pabrik lokal di Sulawesi Selatan.",
  keywords: [
    "Benteng Toba Pratama",
    "suplier arang batok kelapa Makassar",
    "supplier arang batok kelapa Sulawesi Selatan",
    "jual arang batok kelapa curah pabrik",
    "suplier kelapa industri Makassar",
    "suplier kopra Makassar",
    "kopra Sulawesi Selatan",
    "pemasok bahan baku kelapa pabrik",
  ],
  authors: [{ name: COMPANY_INFO.name, url: COMPANY_INFO.siteUrl }],
  creator: COMPANY_INFO.name,
  publisher: COMPANY_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: COMPANY_INFO.siteUrl,
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} — Suplier Arang Batok Kelapa, Kelapa & Kopra Makassar`,
    description:
      "Pasokan rutin arang batok kelapa, kelapa tua industri, dan kopra dari sentra Sulawesi Selatan untuk pabrik lokal di Makassar dan sekitarnya.",
    images: [
      {
        url: "/images/hero-charcoal.jpg",
        width: 1200,
        height: 675,
        alt: `${COMPANY_INFO.name} — Komoditas Arang Batok Kelapa, Kelapa, dan Kopra`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_INFO.name} — Suplier Komoditas Kelapa Makassar`,
    description:
      "Pemasok arang batok kelapa, kelapa industri, dan kopra untuk kebutuhan pabrik lokal di Makassar & Sulawesi Selatan.",
    images: ["/images/hero-charcoal.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${jakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-clip bg-white text-[#111518] selection:bg-[#007A00] selection:text-white">
        <GoogleAnalytics />
        <StructuredData />
        <Navbar />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
