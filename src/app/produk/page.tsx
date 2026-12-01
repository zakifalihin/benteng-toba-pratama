import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ProdukSpecsClient } from "@/components/ProdukSpecsClient";
import { COMPANY_INFO } from "@/data/charcoal-data";

export const metadata: Metadata = {
  title: "Produk & Spesifikasi Teknis",
  description:
    "Spesifikasi teknis arang batok kelapa, kelapa tua industri, dan kopra kering untuk kebutuhan pabrik lokal di Makassar dan Sulawesi Selatan.",
  alternates: {
    canonical: "/produk/",
  },
  openGraph: {
    title: `Produk & Spesifikasi Teknis | ${COMPANY_INFO.name}`,
    description:
      "Parameter teknis kadar air, kadar abu, fixed carbon, ukuran mesh, dan kemasan arang batok kelapa, kelapa, serta kopra.",
    url: `${COMPANY_INFO.siteUrl}/produk/`,
  },
};

export default function ProdukPage() {
  return (
    <>
      <PageHeader
        breadcrumbLabel="Produk"
        breadcrumbPath="/produk/"
        eyebrow="Katalog Komoditas"
        title="Komoditas & Spesifikasi Teknis"
        description="Parameter teknis berikut merupakan standar pasokan rutin kami. Ukuran ayakan, batas kadar air, dan kemasan dapat disesuaikan dengan standar pengadaan pabrik melalui verifikasi sampel pra-kontrak."
        imageSrc="/images/kelapa-industri.jpg"
      />

      <ProdukSpecsClient />

      {/* Permintaan Sampel Callout (#F6F7F6) */}
      <section className="bg-[#F6F7F6] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="bg-white rounded-xl p-8 sm:p-10 shadow-sm border border-neutral-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#007A00]">
                Verifikasi Mutu Pra-Kontrak
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-[#111518]">
                Permintaan Sampel Fisik &amp; Penawaran Harga
              </h2>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4B5563]">
                Tim QC pabrik Anda dapat melakukan uji laboratorium internal
                terhadap sampel fisik komoditas sebelum penandatanganan kontrak
                pengiriman rutin.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3.5 text-sm font-semibold transition-colors shadow-sm"
              >
                Ajukan Sampel &amp; Penawaran
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
