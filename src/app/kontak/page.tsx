import type { Metadata } from "next";
import { MapPin, Mail, Clock, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { KontakFormClient } from "@/components/KontakFormClient";
import { COMPANY_INFO } from "@/data/charcoal-data";

export const metadata: Metadata = {
  title: "Kontak & Permintaan Penawaran",
  description:
    "Hubungi PT Benteng Toba Pratama di Tamalanrea, Makassar untuk permintaan penawaran harga (RFQ) dan sampel arang batok kelapa, kelapa, dan kopra.",
  alternates: {
    canonical: "/kontak/",
  },
  openGraph: {
    title: `Kontak & Permintaan Penawaran | ${COMPANY_INFO.name}`,
    description:
      "Ajukan permintaan penawaran harga (RFQ) dan sampel fisik komoditas kelapa ke kantor operasional kami di Makassar.",
    url: `${COMPANY_INFO.siteUrl}/kontak/`,
  },
};

const MAPS_QUERY = encodeURIComponent(
  "Tambasa II No. 6, RT 001 / RW 006, Kel. Tamalanrea Jaya, Kec. Tamalanrea, Kota Makassar, Sulawesi Selatan 90245, Indonesia"
);

export default function KontakPage() {
  return (
    <>
      <PageHeader
        breadcrumbLabel="Kontak"
        breadcrumbPath="/kontak/"
        eyebrow="Hubungi Tim Pengadaan"
        title="Hubungi Kami & Permintaan Penawaran"
        description="Kirimkan rincian kebutuhan komoditas pabrik Anda melalui formulir RFQ atau email resmi kami di Makassar."
        imageSrc="/images/hero-charcoal.jpg"
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Makassar Address, Hours, Email, Embedded Map */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-[#111518]">
                  <MapPin
                    className="h-4 w-4 text-[#007A00]"
                    strokeWidth={1.75}
                  />
                  <span>Alamat Kantor Resmi</span>
                </div>
                <p className="mt-3 text-base font-semibold text-[#111518]">
                  {COMPANY_INFO.name}
                </p>
                <address className="mt-1.5 not-italic text-sm leading-relaxed text-[#4B5563]">
                  {COMPANY_INFO.addressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </address>
              </div>

              <div className="pt-6 border-t border-[#E5E7EB] space-y-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#111518]">
                  <Clock
                    className="h-4 w-4 text-[#007A00]"
                    strokeWidth={1.75}
                  />
                  <span>Jam Operasional</span>
                </div>
                <p className="text-sm text-[#4B5563]">
                  {COMPANY_INFO.operatingHours}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E5E7EB] space-y-4">
                <div className="text-sm font-semibold text-[#111518]">
                  Email Resmi
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail
                      className="h-4 w-4 text-[#007A00] shrink-0"
                      strokeWidth={1.75}
                    />
                    <div className="min-w-0">
                      <div className="text-xs text-[#4B5563]">
                        Procurement &amp; Penawaran
                      </div>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="text-sm font-medium text-[#111518] hover:text-[#007A00] truncate block"
                      >
                        {COMPANY_INFO.emailDisplay}
                      </a>
                    </div>
                  </div>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-[#F6F7F6] hover:border-[#007A00] hover:text-[#005E00] px-3 py-1.5 text-xs font-medium text-[#111518] shrink-0 transition-colors"
                  >
                    Email
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              {/* Clean Embedded Google Map */}
              <div className="pt-4">
                <div className="rounded-xl overflow-hidden border border-neutral-200/80 shadow-sm bg-[#F6F7F6]">
                  <iframe
                    title="Lokasi Kantor Benteng Toba Pratama — Tambasa II No. 6, Tamalanrea Jaya, Makassar"
                    src={`https://maps.google.com/maps?q=${MAPS_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="mt-3">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007A00] hover:text-[#005E00] transition-colors"
                  >
                    Buka di Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Elevated White RFQ Form */}
            <div className="lg:col-span-7">
              <KontakFormClient />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
