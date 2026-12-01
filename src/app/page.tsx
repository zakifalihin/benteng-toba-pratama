import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
import { ParallaxSection } from "@/components/ParallaxSection";
import { CommodityShowcase } from "@/components/CommodityShowcase";
import { HERO_TRUST_ITEMS, SUPPLY_STEPS } from "@/data/charcoal-data";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (Parallax #1) */}
      <ParallaxSection
        imageSrc="/images/hero-charcoal.jpg"
        speed={0.2}
        priority
        overlayClassName="bg-gradient-to-r from-[#111518]/90 via-[#111518]/75 to-[#111518]/45"
      >
        <div className="mx-auto max-w-6xl px-6 pt-24 pb-16 lg:pt-32 lg:pb-20">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-neutral-300">
              SUPLIER KOMODITAS KELAPA &bull; MAKASSAR
            </p>

            <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.1] text-white">
              Pasokan Arang Batok Kelapa, Kelapa, dan Kopra untuk Pabrik Lokal
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-200">
              Benteng Toba Pratama memasok komoditas hasil kelapa dari sentra
              produksi Sulawesi Selatan dengan standar kadar air terkontrol dan
              pengiriman terjadwal ke fasilitas pabrik Anda.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3.5 text-sm font-semibold transition-colors shadow-sm"
              >
                Minta Penawaran
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/produk"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 hover:bg-white/15 text-white px-6 py-3.5 text-sm font-medium transition-colors"
              >
                Lihat Spesifikasi Produk
                <ArrowDownRight
                  className="h-4 w-4 text-neutral-300"
                  strokeWidth={1.5}
                />
              </Link>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/15 grid grid-cols-1 md:grid-cols-3 gap-8">
            {HERO_TRUST_ITEMS.map((item) => (
              <div key={item.value}>
                <div className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                  {item.value}
                </div>
                <p className="mt-1.5 text-sm text-neutral-300 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* 2. Ringkasan Komoditas (#FFFFFF) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#007A00]">
                Komoditas Utama
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#111518]">
                Pasokan Hasil Kelapa untuk Kebutuhan Industri
              </h2>
            </div>
            <Link
              href="/produk"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A00] hover:text-[#005E00] transition-colors shrink-0"
            >
              Semua Spesifikasi Teknis
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <CommodityShowcase />
        </div>
      </section>

      {/* 3. Mid-Page Parallax Banner (Parallax #2) */}
      <ParallaxSection
        imageSrc="/images/warehouse-qc.jpg"
        speed={0.18}
        overlayClassName="bg-[#111518]/75"
        ariaLabel="Komitmen pasokan pabrik lokal"
      >
        <div className="mx-auto max-w-6xl px-6 py-24 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-neutral-300">
              Komitmen Pasokan Jangka Panjang
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight leading-snug text-white">
              Menjaga ketersediaan bahan baku arang batok kelapa, kelapa tua,
              dan kopra secara rutin agar operasional pabrik lokal di Makassar
              dan Sulawesi Selatan berjalan tanpa hambatan stok.
            </h2>
          </div>
        </div>
      </ParallaxSection>

      {/* 4. Ringkasan Alur Kerja & Closing CTA (#F6F7F6) */}
      <section className="bg-[#F6F7F6] py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-[#007A00]">
                Alur Kerja Pasokan
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#111518]">
                Dari Kebun hingga Gudang Pabrik
              </h2>
            </div>
            <Link
              href="/pasokan"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#007A00] hover:text-[#005E00] transition-colors shrink-0"
            >
              Pelajari Alur Pasokan &amp; QC
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SUPPLY_STEPS.map((item) => (
              <div
                key={item.step}
                className="border-t-2 border-[#007A00] pt-5"
              >
                <div className="text-sm font-bold text-[#007A00]">
                  {item.step}
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#111518]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.checkpoint}
                </p>
              </div>
            ))}
          </div>

          {/* Clean Closing CTA Banner */}
          <div className="mt-16 rounded-xl bg-white p-8 sm:p-10 shadow-sm border border-neutral-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111518]">
                Siap Membahas Kebutuhan Bahan Baku Pabrik Anda?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Sampaikan estimasi tonase bulanan, parameter kadar air, serta
                permintaan sampel fisik kepada tim pengadaan kami di Makassar.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#007A00] hover:bg-[#005E00] text-white px-6 py-3.5 text-sm font-semibold transition-colors shadow-sm"
              >
                Minta Penawaran
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
