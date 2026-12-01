import { COMPANY_INFO, COMMODITIES } from "@/data/charcoal-data";

export function StructuredData() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "WholesaleStore",
    "@id": `${COMPANY_INFO.siteUrl}/#organization`,
    name: COMPANY_INFO.name,
    alternateName: "BTP",
    url: COMPANY_INFO.siteUrl,
    logo: `${COMPANY_INFO.siteUrl}/logo-btp.png`,
    image: `${COMPANY_INFO.siteUrl}/images/hero-charcoal.jpg`,
    description:
      "Perusahaan lokal Makassar yang bergerak sebagai suplier komoditas hasil kelapa: arang batok kelapa, kelapa industri, dan kopra untuk kebutuhan pabrik-pabrik lokal di Sulawesi Selatan.",
    email: COMPANY_INFO.emailDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tambasa II No. 6, RT 001 / RW 006, Kel. Tamalanrea Jaya",
      addressLocality: "Kec. Tamalanrea, Kota Makassar",
      addressRegion: "Sulawesi Selatan",
      postalCode: "90245",
      addressCountry: "ID",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Makassar",
      },
      {
        "@type": "AdministrativeArea",
        name: "Sulawesi Selatan",
      },
      {
        "@type": "Country",
        name: "Indonesia",
      },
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
        opens: "08:00",
        closes: "17:00",
      },
    ],
    makesOffer: COMMODITIES.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: item.name,
        description: item.summary,
        image: `${COMPANY_INFO.siteUrl}${item.image}`,
        category: "Komoditas Hasil Kelapa Industri",
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
    />
  );
}
