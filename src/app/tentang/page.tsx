import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { COMPANY_INFO, PARTNERSHIP_PRINCIPLES } from "@/data/charcoal-data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil PT Benteng Toba Pratama di Makassar, pemasok arang batok kelapa, kelapa industri, dan kopra dari sentra Sulawesi Selatan untuk pabrik-pabrik lokal.",
  alternates: {
    canonical: "/tentang/",
  },
  openGraph: {
    title: `Tentang Kami | ${COMPANY_INFO.name}`,
    description:
      "Mitra pasokan bahan baku komoditas kelapa di Tamalanrea, Makassar dengan komitmen konsistensi pasokan dan transparansi mutu.",
    url: `${COMPANY_INFO.siteUrl}/tentang/`,
  },
};

export default function TentangPage() {
  return (
    <>
      <PageHeader
        breadcrumbLabel="Tentang Kami"
        breadcrumbPath="/tentang/"
        eyebrow="Profil Perusahaan"
        title="Tentang Benteng Toba Pratama"
        description="Perusahaan lokal Makassar yang menghubungkan sentra produksi kelapa Sulawesi Selatan dengan kebutuhan bahan baku pabrik-pabrik industri."
        imageSrc="/images/kopra-kering.jpg"
      />

      {/* Profil Perusahaan (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-sm bg-[#F6F7F6]">
                <Image
                  src="/images/warehouse-qc.jpg"
                  alt="Aktivitas penyortiran dan pengemasan komoditas kelapa di gudang Makassar"
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111518]/80 via-[#111518]/35 to-transparent p-6">
                  <p className="text-xs font-medium text-neutral-200">
                    Operasional Gudang &amp; Sortir
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Tamalanrea, Kota Makassar
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#007A00]">
                Mitra Pasokan Komoditas Lokal
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111518]">
                Menghubungkan Sentra Kelapa Sulawesi Selatan ke Lini Produksi
                Pabrik
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4B5563]">
                {COMPANY_INFO.name} (BTP) beroperasi di Makassar sebagai suplier
                komoditas hasil kelapa yang berfokus pada tiga produk utama:
                arang batok kelapa, kelapa tua industri, dan kopra kering. Kami
                bekerja langsung dengan jaringan petani dan pengumpul daerah di
                Sulawesi Selatan untuk menjaga kestabilan volume dan kualitas
                pasokan.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Setiap komoditas yang masuk ke fasilitas sortir kami diperiksa
                kadar air, kebersihan fisik, serta keseragaman ukurannya sebelum
                dikirim ke pabrik karbon aktif, pabrik minyak kelapa, maupun
                industri pengolahan di Makassar dan sekitarnya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prinsip Kemitraan Pabrik (#F6F7F6) */}
      <section className="bg-[#F6F7F6] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#007A00]">
              Prinsip Kerja B2B
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#111518]">
              Standar Kemitraan Pabrik
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            {PARTNERSHIP_PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="border-t-2 border-[#007A00] pt-6"
              >
                <div className="text-sm font-bold text-[#007A00]">
                  0{idx + 1}
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-[#111518]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Informasi Kantor Operasional (#FFFFFF) */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-xl border border-neutral-200/80 bg-[#F6F7F6]/60 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#007A00]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                <span>Kantor Operasional Makassar</span>
              </div>
              <h2 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-[#111518]">
                {COMPANY_INFO.name}
              </h2>
              <address className="mt-2 not-italic text-sm sm:text-base leading-relaxed text-[#4B5563]">
                {COMPANY_INFO.addressSingleLine}
              </address>
              <p className="mt-2 text-xs text-[#4B5563]">
                Jam Operasional: {COMPANY_INFO.operatingHours} &bull; Email:{" "}
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-medium text-[#111518] hover:text-[#007A00]"
                >
                  {COMPANY_INFO.emailDisplay}
                </a>
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3.5 text-sm font-semibold transition-colors shadow-sm"
              >
                Hubungi Tim Pengadaan
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
